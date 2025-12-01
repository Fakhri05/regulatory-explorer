import React from "react";
import { Calendar, Building, Bookmark, FileText, Loader2 } from "lucide-react";

const DocumentList = ({
  documents,
  selectedDoc,
  onSelectDoc,
  bookmarks,
  onToggleBookmark,
  loading,
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
        <p className="text-gray-600">Loading regulatory documents...</p>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-12 text-center">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600">No documents found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Documents ({documents.length})
      </h2>
      {documents.map((doc) => (
        <div
          key={doc.id}
          className={`bg-white rounded-lg shadow p-4 cursor-pointer transition-all hover:shadow-lg ${
            selectedDoc?.id === doc.id ? "ring-2 ring-indigo-500" : ""
          }`}
          onClick={() => onSelectDoc(doc)}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-800 flex-1">{doc.title}</h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(doc.id);
              }}
              className={`ml-2 ${
                bookmarks.includes(doc.id)
                  ? "text-yellow-500"
                  : "text-gray-400 hover:text-yellow-500"
              }`}
              aria-label={
                bookmarks.includes(doc.id) ? "Remove bookmark" : "Add bookmark"
              }
            >
              <Bookmark
                className="w-5 h-5"
                fill={bookmarks.includes(doc.id) ? "currentColor" : "none"}
              />
            </button>
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {doc.date}
            </span>
            <span className="flex items-center gap-1">
              <Building className="w-4 h-4" />
              {doc.agency}
            </span>
            <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded">
              {doc.type}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentList;
