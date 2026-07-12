import { useEffect, useMemo, useState } from "react";
import Button from "../components/ui/Button";
import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/shared/PageHeader";

import ComponentToolbar from "../components/library/ComponentToolbar";
import ComponentGrid from "../components/library/ComponentGrid";

import EmptyState from "../components/ui/EmptyState";
import Pagination from "../components/ui/Pagination";

import { components } from "../../data/components";

const ITEMS_PER_PAGE = 12;

const Components = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search, category]);

  const normalizedSearch = search.trim().toLowerCase();
  const normalizedCategory = category.toLowerCase();

  const filteredComponents = useMemo(() => {
    return components.filter((component) => {
      const matchesSearch =
        component.name.toLowerCase().includes(normalizedSearch) ||
        component.description.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        normalizedCategory === "all" ||
        component.category.toLowerCase() === normalizedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [normalizedSearch, normalizedCategory]);

  const paginatedComponents = useMemo(() => {
    return filteredComponents.slice(
      (page - 1) * ITEMS_PER_PAGE,
      page * ITEMS_PER_PAGE,
    );
  }, [filteredComponents, page]);
  const totalPages = Math.ceil(filteredComponents.length / ITEMS_PER_PAGE);

  return (
    <PageContainer className="space-y-8 py-8">
      <PageHeader
        title="Components Library"
        description="Browse beautifully crafted UI components for your next project."
      />

      <ComponentToolbar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
      />

      {filteredComponents.length === 0 ? (
        <EmptyState
          title="No components found"
          description="Try changing your search or filters."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
            >
              Clear Filters
            </Button>
          }
        />
      ) : (
        <>
          <ComponentGrid components={paginatedComponents} />

          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </PageContainer>
  );
};

export default Components;
