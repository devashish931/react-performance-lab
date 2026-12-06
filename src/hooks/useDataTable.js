import { useMemo, useState } from "react";

export function useDataTable({
  data,
  searchKeys = [],
  filterConfig = {},
  initialSort = "name",
  pageSize = 20,
}) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(() => {
    return data
      .filter((item) => {
        const matchesSearch =
          !query ||
          searchKeys.some((key) =>
            String(item[key] ?? "")
              .toLowerCase()
              .includes(query.toLowerCase())
          );

        const matchesFilters = Object.entries(filterConfig).every(([key]) => {
          const value = filters[key];
          return !value || value === "All" || item[key] === value;
        });

        return matchesSearch && matchesFilters;
      })
      .sort((a, b) =>
        String(a[sort] ?? "").localeCompare(String(b[sort] ?? ""), undefined, {
          numeric: true,
        })
      )
      .slice((page - 1) * pageSize, page * pageSize);
  }, [data, query, searchKeys, filters, filterConfig, sort]);

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;

  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const updateQuery = (value) => {
    setQuery(value);
    setPage(1);
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const toggleSelection = (id, checked) => {
    setSelected((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((item) => item !== id)
    );
  };

  const togglePageSelection = (checked) => {
    const visibleIds = visible.map((item) => item.id);

    setSelected((prev) =>
      checked
        ? [...new Set([...prev, ...visibleIds])]
        : prev.filter((id) => !visibleIds.includes(id))
    );
  };

  return {
    query,
    updateQuery,
    filters,
    updateFilter,
    sort,
    setSort,
    page,
    setPage,
    selected,
    toggleSelection,
    togglePageSelection,
    filtered,
    visible,
    totalPages,
  };
}
