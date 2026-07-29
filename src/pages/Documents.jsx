import { useMemo, useState } from "react";

import DocumentCard from "../components/documents/DocumentCard";
import DocumentFilters from "../components/documents/DocumentFilters";
import DocumentSearch from "../components/documents/DocumentSearch";
import StorageCard from "../components/documents/StorageCard";
import KnowledgeInsights from "../components/documents/KnowledgeInsights";
import RecentActivity from "../components/documents/RecentActivity";

import {
  documents,
  documentCategories,
  documentTypes,
  documentStats,
  recentActivities,
} from "../data/documents";

import { Plus } from "lucide-react";

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedType, setSelectedType] = useState("All");

  const [aiOnly, setAiOnly] = useState(false);

  const [sortBy, setSortBy] = useState("newest");

  const filteredDocuments = useMemo(() => {
    let filtered = [...documents];

    // Search
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();

      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.category.toLowerCase().includes(query) ||
          doc.tags.some((tag) =>
            tag.toLowerCase().includes(query)
          )
      );
    }

    // Category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (doc) => doc.category === selectedCategory
      );
    }

    // File Type
    if (selectedType !== "All") {
      filtered = filtered.filter(
        (doc) => doc.type === selectedType
      );
    }

    // AI Indexed
    if (aiOnly) {
      filtered = filtered.filter((doc) => doc.aiIndexed);
    }

    // Sorting
    switch (sortBy) {
      case "name":
        filtered.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "confidence":
        filtered.sort(
          (a, b) => b.confidence - a.confidence
        );
        break;

      case "size":
        filtered.sort((a, b) =>
          a.size.localeCompare(b.size)
        );
        break;

      default:
        filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
  }, [
    searchTerm,
    selectedCategory,
    selectedType,
    aiOnly,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-slate-950 p-6">

      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Document Center
          </h1>

          <p className="mt-2 text-slate-400">
            AI-powered industrial knowledge base for
            manuals, SOPs, maintenance logs and reports.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white shadow-lg transition hover:scale-105">
          <Plus size={18} />
          Upload Document
        </button>

      </div>

      {/* Search */}
      <DocumentSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        aiOnly={aiOnly}
        setAiOnly={setAiOnly}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={documentCategories}
        types={documentTypes}
      />

      {/* Main Layout */}
      <div className="mt-8 grid gap-8 xl:grid-cols-12">

        {/* Left Sidebar */}
        <div className="xl:col-span-3">

          <DocumentFilters
            categories={documentCategories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            documents={documents}
            stats={documentStats}
          />

        </div>

        {/* Documents */}
        <div className="xl:col-span-6">

          <div className="mb-5 flex items-center justify-between">

            <h2 className="text-2xl font-semibold text-white">
              Documents
            </h2>

            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">
              {filteredDocuments.length} Results
            </span>

          </div>

          {filteredDocuments.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900 p-16 text-center">

              <h3 className="text-xl font-semibold text-white">
                No documents found
              </h3>

              <p className="mt-3 text-slate-400">
                Try changing your filters or search term.
              </p>

            </div>
          ) : (
            <div className="grid gap-6">
              {filteredDocuments.map((document) => (
                <DocumentCard
                  key={document.id}
                  document={document}
                />
              ))}
            </div>
          )}

        </div>

        {/* Right Sidebar */}
        <div className="space-y-8 xl:col-span-3">

          <StorageCard
            stats={documentStats}
            documents={documents}
          />

          <KnowledgeInsights
            stats={documentStats}
          />

          <RecentActivity
            activities={recentActivities}
          />

        </div>

      </div>

    </div>
  );
}