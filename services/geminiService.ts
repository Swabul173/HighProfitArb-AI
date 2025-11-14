
import { GoogleGenAI } from "@google/genai";
import { Signal } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini AI features will be disabled.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const analyzeSignalWithGemini = async (signal: Signal): Promise<string> => {
  if (!ai) {
    throw new Error("Gemini AI client is not initialized. Please set your API_KEY.");
  }

  const {
    pair,
    buyExchange,
    sellExchange,
    buyPrice,
    sellPrice,
    netProfitPercent,
    liquidityBuy,
    liquiditySell,
    timeEstimate
  } = signal;

  const prompt = `
    Act as an expert crypto arbitrage analyst. Provide a concise risk and execution analysis for the following arbitrage opportunity.
    Do not give financial advice. Focus on potential risks, execution complexities, and factors to consider. Use markdown for formatting.

    **Arbitrage Signal Details:**
    - **Pair:** ${pair}
    - **Strategy:** Buy on ${buyExchange} and sell on ${sellExchange}
    - **Buy Price:** $${buyPrice.toLocaleString()}
    - **Sell Price:** $${sellPrice.toLocaleString()}
    - **Net Profit:** ${netProfitPercent.toFixed(2)}%
    - **Liquidity (Buy/Sell):** $${(liquidityBuy / 1000000).toFixed(2)}M / $${(liquiditySell / 1000000).toFixed(2)}M
    - **Estimated Time:** ${timeEstimate}

    **Your Analysis should cover:**
    1.  **Overall Feasibility Score (1-10):** A quick judgment on how realistic this trade is.
    2.  **Key Risks:** What are the top 3-4 risks? (e.g., price convergence, withdrawal delays, wallet maintenance, liquidity issues).
    3.  **Execution Strategy:** Brief advice on execution (e.g., "confirm exchange status before starting," "use fastest network for withdrawal").
    4.  **Verdict:** A concluding sentence on whether this is a high-quality or risky signal.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            return "Gemini API Error: The provided API key is not valid. Please check your key.";
        }
         if (error.message.includes('quota')) {
            return "Gemini API Error: You have exceeded your API quota. Please check your usage limits.";
        }
    }
    return "An unexpected error occurred while communicating with the Gemini API.";
  }
};
