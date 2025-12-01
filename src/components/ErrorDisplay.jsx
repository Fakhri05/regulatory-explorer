import React from "react";
import { AlertCircle } from "lucide-react";

const ErrorDisplay = ({ error }) => {
  if (!error) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3">
      <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
      <p className="text-red-800">{error}</p>
    </div>
  );
};

export default ErrorDisplay;
