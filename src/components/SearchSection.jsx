import React, { useState } from "react";
import { Search, Bookmark, Filter, Sparkles, Loader2 } from "lucide-react";

const SearchSection = ({
  onAISearch,
  onBasicSearch,
  onFilterChange,
  documentTypes,
  filterType,
  bookmarkCount,
  aiProcessing,
  aiInsight,
}) => {
  const [aiSearchQuery, setAiSearchQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAISearch = () => {
    onAISearch(aiSearchQuery);
  };

  const handleBasicSearch = (value) => {
    setSearchQuery(value);
    onBasicSearch(value);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      {/* AI Natural Language Search */}
      <div className="mb-4">
        <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          AI-Powered Natural Language Search
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={aiSearchQuery}
            onChange={(e) => setAiSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAISearch()}
            placeholder="Try: 'show me annual reports' or 'recent company events'"
            className="flex-1 px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={aiProcessing}
          />
          <button
            onClick={handleAISearch}
            disabled={aiProcessing || !aiSearchQuery.trim()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {aiProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI Search
              </>
            )}
          </button>
        </div>
        {aiInsight && (
          <div className="mt-2 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
            <p className="text-sm text-indigo-800">
              <strong>AI Insight:</strong> {aiInsight}
            </p>
          </div>
        )}
      </div>

      {/* Basic Search */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Basic Text Search
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleBasicSearch(e.target.value)}
            placeholder="Search by title, type, or description..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => onFilterChange("all")}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
            filterType === "all"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <Filter className="w-4 h-4" />
          All Documents
        </button>
        <button
          onClick={() => onFilterChange("bookmarked")}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
            filterType === "bookmarked"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <Bookmark className="w-4 h-4" />
          Bookmarked ({bookmarkCount})
        </button>
        {documentTypes.slice(0, 5).map((type) => (
          <button
            key={type}
            onClick={() => onFilterChange(type)}
            className={`px-4 py-2 rounded-lg ${
              filterType === type
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchSection;
