import { useState, useEffect, useCallback } from "react";
import { fetchSECFilings } from "../services/secApi";
import { performAISearch, filterDocumentsByAI } from "../services/aiService";

/**
 * Custom hook for managing document state and operations
 * @returns {Object} Document state and handlers
 */
export const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiInsight, setAiInsight] = useState(null);

  // Fetch documents on mount
  useEffect(() => {
    loadDocuments();
  }, []);

  /**
   * Load documents from SEC API
   */
  const loadDocuments = async () => {
    setLoading(true);
    setError(null);

    try {
      const docs = await fetchSECFilings();
      setDocuments(docs);
      setFilteredDocs(docs);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Perform AI-powered search
   * @param {string} query - Natural language query
   */
  const searchWithAI = async (query) => {
    if (!query.trim()) return;

    setAiProcessing(true);
    setError(null);

    try {
      const result = await performAISearch(query, documents);
      const filtered = filterDocumentsByAI(documents, result);

      setFilteredDocs(filtered);
      setAiInsight(result.explanation);
    } catch (err) {
      setError("AI search failed: " + err.message);
    } finally {
      setAiProcessing(false);
    }
  };

  /**
   * Basic text search
   * @param {string} query - Search query
   */
  const searchBasic = useCallback(
    (query) => {
      setAiInsight(null);

      if (!query.trim()) {
        setFilteredDocs(documents);
        return;
      }

      const filtered = documents.filter(
        (doc) =>
          doc.title.toLowerCase().includes(query.toLowerCase()) ||
          doc.type.toLowerCase().includes(query.toLowerCase()) ||
          doc.description.toLowerCase().includes(query.toLowerCase())
      );

      setFilteredDocs(filtered);
    },
    [documents]
  );

  /**
   * Filter documents by type
   * @param {string} type - Document type or 'all'
   * @param {Array} bookmarks - Bookmarked document IDs
   */
  const filterByType = useCallback(
    (type, bookmarks = []) => {
      setAiInsight(null);

      if (type === "all") {
        setFilteredDocs(documents);
      } else if (type === "bookmarked") {
        setFilteredDocs(documents.filter((doc) => bookmarks.includes(doc.id)));
      } else {
        setFilteredDocs(documents.filter((doc) => doc.type === type));
      }
    },
    [documents]
  );

  /**
   * Get unique document types
   */
  const getDocumentTypes = useCallback(() => {
    return [...new Set(documents.map((d) => d.type))];
  }, [documents]);

  return {
    documents,
    filteredDocs,
    loading,
    error,
    aiProcessing,
    aiInsight,
    loadDocuments,
    searchWithAI,
    searchBasic,
    filterByType,
    getDocumentTypes,
  };
};
