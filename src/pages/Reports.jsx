import { useMemo, useState } from "react";

import {
  reports,
  reportCategories,
  reportStatuses,
  reportFormats,
  reportStats,
  recentReportActivity,
  aiInsights,
} from "../data/reports";

import ReportStats from "../components/reports/ReportStats";
import ReportSearch from "../components/reports/ReportSearch";
import ReportFilters from "../components/reports/ReportFilters";
import ReportCard from "../components/reports/ReportCard";
import AIReportInsights from "../components/reports/AIReportInsights";
import RecentReports from "../components/reports/RecentReports";

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedStatus, setSelectedStatus] =
    useState("All");

  const [selectedFormat, setSelectedFormat] =
    useState("All");

  const [aiOnly, setAiOnly] = useState(false);

  const [sortBy, setSortBy] =
    useState("date");

  const filteredReports = useMemo(() => {
    let filtered = [...reports];

    if (searchTerm) {
      filtered = filtered.filter((report) =>
        `${report.title} ${report.machine} ${report.category}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (report) =>
          report.category === selectedCategory
      );
    }

    if (selectedStatus !== "All") {
      filtered = filtered.filter(
        (report) =>
          report.status === selectedStatus
      );
    }

    if (selectedFormat !== "All") {
      filtered = filtered.filter(
        (report) =>
          report.format === selectedFormat
      );
    }

    if (aiOnly) {
      filtered = filtered.filter(
        (report) => report.aiGenerated
      );
    }

    switch (sortBy) {
      case "downloads":
        filtered.sort(
          (a, b) =>
            b.downloads - a.downloads
        );
        break;

      case "confidence":
        filtered.sort(
          (a, b) =>
            b.confidence - a.confidence
        );
        break;

      case "title":
        filtered.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "date":
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.generatedOn) -
            new Date(a.generatedOn)
        );
    }

    return filtered;
  }, [
    searchTerm,
    selectedCategory,
    selectedStatus,
    selectedFormat,
    aiOnly,
    sortBy,
  ]);

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div>

        <h1 className="text-3xl font-bold text-white">
          Reports
        </h1>

        <p className="mt-2 text-slate-400">
          View, manage and analyze AI-generated factory reports.
        </p>

      </div>

      {/* Stats */}
      <ReportStats stats={reportStats} />

      {/* Search */}
      <ReportSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}

        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}

        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}

        selectedFormat={selectedFormat}
        setSelectedFormat={setSelectedFormat}

        aiOnly={aiOnly}
        setAiOnly={setAiOnly}

        sortBy={sortBy}
        setSortBy={setSortBy}

        categories={reportCategories}
        statuses={reportStatuses}
        formats={reportFormats}
      />

      {/* Content */}
      <div className="grid gap-8 xl:grid-cols-[280px_1fr_380px]">

        {/* Sidebar */}
        <ReportFilters
          reports={reports}
          categories={reportCategories}
          selectedCategory={selectedCategory}
          setSelectedCategory={
            setSelectedCategory
          }
        />

        {/* Report Cards */}
        <div className="space-y-6">

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold text-white">
              Available Reports
            </h2>

            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
              {filteredReports.length} Reports
            </span>

          </div>

          <div className="grid gap-6">

            {filteredReports.length ? (
              filteredReports.map((report) => (
                <ReportCard
                  key={report.id}
                  report={report}
                  onPreview={() =>
                    console.log(
                      "Preview",
                      report.title
                    )
                  }
                  onDownload={() =>
                    console.log(
                      "Download",
                      report.title
                    )
                  }
                />
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-700 p-12 text-center text-slate-400">
                No reports found.
              </div>
            )}

          </div>

        </div>

        {/* Right Panel */}
        <div className="space-y-8">

          <AIReportInsights
            insights={aiInsights}
          />

          <RecentReports
            activities={recentReportActivity}
          />

        </div>

      </div>

    </div>
  );
}