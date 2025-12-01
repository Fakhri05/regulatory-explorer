import { useState, useEffect } from "react";
import { STORAGE_KEYS } from "../utils/constants";

/**
 * Custom hook for managing bookmarked documents (Strict‑Mode safe)
 * @returns {Object} Bookmark state and handlers
 */
export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error reading bookmarks:", error);
      return [];
    }
  });

  // Save bookmarks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (error) {
      console.error("Error saving bookmarks:", error);
    }
  }, [bookmarks]);

  /** Toggle bookmark for a document */
  const toggleBookmark = (docId) => {
    setBookmarks((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId]
    );
  };

  /** Check if a document is bookmarked */
  const isBookmarked = (docId) => bookmarks.includes(docId);

  /** Clear all bookmarks */
  const clearBookmarks = () => setBookmarks([]);

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    clearBookmarks,
  };
};
