import { useState, useMemo, useEffect } from "react";
import { copyCode, downloadCode, createFileName } from "../../utils/codeUtils";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";
import { getGenerations, deleteGeneration } from "../../services/history";
import Spinner from "../components/ui/Spinner";

import HistoryCard from "../components/history/HistoryCard";
import EmptyState from "../components/ui/EmptyState";
import HistoryDetailsModal from "../components/history/HistoryDetailsModal";
import HistoryFilters from "../components/history/HistoryFilters";
import Button from "../components/ui/Button";
const GenerationHistory = () => {
  // Replace with API data later
  const [history, setHistory] = useState([]);
const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedGeneration, setSelectedGeneration] = useState(null);

  useEffect(() => {
  const fetchHistory = async () => {
    try {
      const res = await getGenerations();

      setHistory(res.data.generations ?? []);
    } catch (error) {
      console.error("Failed to load history:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchHistory();
}, []);
  const handleView = (generation) => {
    setSelectedGeneration(generation);
  };

  const handleCopy = async (generation) => {
    if (!generation?.generatedCode) return;

    try {
      await copyCode(generation.generatedCode);

      // TODO: Replace with Toast
      alert("Code copied!");
    } catch (error) {
      console.error(error);
    }
  };

  const handleDownload = (generation) => {
    if (!generation?.generatedCode) return;

    downloadCode(
      generation.generatedCode,
      `luvui-${createFileName(generation.prompt)}.jsx`,
    );
  };

  const handleDelete = async (generation) => {
  if (!window.confirm("Delete this generation?")) return;

  try {
    await deleteGeneration(generation._id);

    setHistory((prev) =>
      prev.filter((item) => item._id !== generation._id)
    );

    if (selectedGeneration?._id === generation._id) {
      setSelectedGeneration(null);
    }
  } catch (error) {
    console.error("Failed to delete generation:", error);
  }
};

  const filteredHistory = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return history.filter((generation) => {
      const matchesSearch =
        generation.prompt?.toLowerCase().includes(normalizedSearch) ||
        generation.model?.toLowerCase().includes(normalizedSearch);

      const matchesStatus = status === "all" || generation.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [history, search, status]);

  if (loading) {
  return (
    <PageContainer className="flex min-h-[60vh] items-center justify-center">
      <Spinner size="lg" />
    </PageContainer>
  );
}

  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Generation History"
        description="View and manage your previously generated components."
      />
      <HistoryFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      {filteredHistory.length === 0 ? (
        <EmptyState
          title="No generations found"
          description="Try changing your search or filters."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setSearch("");
                setStatus("all");
              }}
            >
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-6">
          {filteredHistory.map((generation) => (
            <HistoryCard
              key={generation._id}
              generation={generation}
              onView={handleView}
              onCopy={handleCopy}
              onDownload={handleDownload}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <HistoryDetailsModal
        open={!!selectedGeneration}
        generation={selectedGeneration}
        onClose={() => setSelectedGeneration(null)}
        onCopy={handleCopy}
        onDownload={handleDownload}
      />
    </PageContainer>
  );
};

export default GenerationHistory;
