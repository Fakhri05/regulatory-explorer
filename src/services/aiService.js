// src/services/aiService.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

/**
 * Perform AI-powered natural language search using Gemini
 * @param {string} query - User's natural language query
 * @param {Array} documents - Available documents to search
 * @returns {Promise<Object>} Gemini response in JSON format
 */
export const performAISearch = async (query, documents) => {
  const filingTypes = [...new Set(documents.map((d) => d.type))];
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
  Given this natural language query: "${query}"
  And these SEC filing types: ${filingTypes.join(", ")}

  Please respond with ONLY a JSON object:
  {
    "filingTypes": ["array of relevant SEC form types like 10-K, 8-K, etc"],
    "explanation": "brief explanation of what the user is looking for",
    "keywords": ["relevant keywords to filter descriptions"]
  }

  Examples:
  - "show me annual reports" -> {"filingTypes": ["10-K"], "explanation": "Annual comprehensive reports", "keywords": ["annual", "report"]}
  - "recent company changes or events" -> {"filingTypes": ["8-K"], "explanation": "Current event disclosures", "keywords": ["event", "change"]}
  - "quarterly financials" -> {"filingTypes": ["10-Q"], "explanation": "Quarterly financial reports", "keywords": ["quarterly", "financial"]}
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = (result.response.text() || "").trim();

    // Extract only the JSON part (Gemini sometimes wraps output in text)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Invalid JSON from Gemini");

    const parsed = JSON.parse(jsonMatch[0]);
    return parsed;
  } catch (error) {
    console.error("Gemini search error:", error);
    throw new Error("Failed to process Gemini query");
  }
};

/**
 * Filter documents based on AI analysis
 * @param {Array} documents - All documents
 * @param {Object} aiResult - AI analysis result
 * @returns {Array} Filtered documents
 */
export const filterDocumentsByAI = (documents, aiResult) => {
  return documents.filter((doc) => {
    const matchType =
      aiResult.filingTypes?.length === 0 ||
      aiResult.filingTypes?.includes(doc.type);

    const matchKeyword =
      aiResult.keywords?.length === 0 ||
      aiResult.keywords?.some(
        (kw) =>
          doc.title.toLowerCase().includes(kw.toLowerCase()) ||
          doc.description.toLowerCase().includes(kw.toLowerCase())
      );

    return matchType || matchKeyword;
  });
};
