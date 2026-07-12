import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";

const ComponentToolbar = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
}) => {
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-[1fr_240px]">
      <SearchBar
        value={search}
        onChange={onSearchChange}
      />

      <CategoryFilter
        value={category}
        onChange={onCategoryChange}
      />
    </div>
  );
};

export default ComponentToolbar;