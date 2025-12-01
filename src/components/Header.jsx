import React from "react";
import { FileText } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-8 h-8 text-indigo-600" />
        <h1 className="text-3xl font-bold text-gray-800">
          AI-Powered Regulatory Explorer
        </h1>
      </div>
      <p className="text-gray-600">
        Discover and analyze SEC regulatory filings with AI-enhanced search
      </p>
    </header>
  );
};

export default Header;
