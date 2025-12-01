import React from 'react';
import { FileText } from 'lucide-react';
import { getSECDocumentUrl } from '../services/secApi';

const DocumentDetail = ({ document }) => {
  if (!document) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center sticky top-4">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600">Select a document to view details</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Document Details
      </h2>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600">Title</label>
          <p className="text-gray-800">{document.title}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">
            Filing Date
          </label>
          <p className="text-gray-800">{document.date}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">
            Document Type
          </label>
          <p className="text-gray-800">{document.type}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">Agency</label>
          <p className="text-gray-800">{document.agency}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">
            Primary Document
          </label>
          <p className="text-gray-800">{document.description}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">
            Accession Number
          </label>
          <p className="text-gray-800 font-mono text-sm">{document.id}</p>
        </div>
        <a
          href={getSECDocumentUrl(document)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          View on SEC Website
        </a>
      </div>
    </div>
  );
};

export default DocumentDetail;