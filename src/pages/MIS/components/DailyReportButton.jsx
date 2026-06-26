import React, { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { AllModulesPDF } from "../../../utils/AllModulesPDF";
import { FileText, Loader2, ChevronDown } from "lucide-react";

const DailyReportButton = ({ dataSheetRows = [] }) => {
  const [generating, setGenerating] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleGeneratePDF = async (reportType = "full") => {
    try {
      setGenerating(true);
      setShowDropdown(false);

      const today = new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      const blob = await pdf(
        <AllModulesPDF
          dataSheetRows={dataSheetRows}
          reportDate={today}
          reportType={reportType}
        />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `MIS-Daily-Report-${new Date().toISOString().split("T")[0]}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating daily report PDF:", error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex">
        <button
          onClick={() => handleGeneratePDF("full")}
          disabled={generating}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-l-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {generating ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <FileText className="h-4 w-4 mr-2" />
          )}
          {generating ? "Generating..." : "Daily Report"}
        </button>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          disabled={generating}
          className="inline-flex items-center px-2 py-2 border border-l-0 border-transparent rounded-r-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-60"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {showDropdown && (
        <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
          <div className="py-1">
            <button
              onClick={() => handleGeneratePDF("full")}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Full Report (All Modules)
            </button>
            <button
              onClick={() => handleGeneratePDF("summary")}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Summary Only
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyReportButton;
