import React, { useState } from "react";

import Header from "./components/Header";
import SearchSection from "./components/SearchSection";
import DocumentList from "./components/DocumentList";
import DocumentDetail from "./components/DocumentDetail";
import ErrorDisplay from "./components/ErrorDisplay";

import { useDocuments } from "./hooks/useDocuments";
import { useBookmarks } from "./hooks/useBookmarks";

export default function App() {
  // UI state
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [filterType, setFilterType] = useState("all");

  // Custom hooks
  const {
    filteredDocs,
    loading,
    error,
    aiProcessing,
    aiInsight,
    searchWithAI,
    searchBasic,
    filterByType,
    getDocumentTypes,
  } = useDocuments();

  const { bookmarks, toggleBookmark } = useBookmarks();

  // Handle filter change
  const handleFilterChange = (type) => {
    setFilterType(type);
    filterByType(type, bookmarks);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* App Header */}
        <Header />

        {/* Search Bar + Filters */}
        <SearchSection
          onAISearch={searchWithAI}
          onBasicSearch={searchBasic}
          onFilterChange={handleFilterChange}
          documentTypes={getDocumentTypes()}
          filterType={filterType}
          bookmarkCount={bookmarks.length}
          aiProcessing={aiProcessing}
          aiInsight={aiInsight}
        />

        {/* Error Display */}
        <ErrorDisplay error={error} />

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <DocumentList
            documents={filteredDocs}
            selectedDoc={selectedDoc}
            onSelectDoc={setSelectedDoc}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            loading={loading}
          />

          <DocumentDetail document={selectedDoc} />
        </div>
      </div>
    </div>
  );
}
