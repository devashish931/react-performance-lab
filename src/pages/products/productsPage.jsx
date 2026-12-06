import { useState } from "react";
import { useDataTable } from "../../hooks/useDataTable";
import PageTitle from "../../components/pageTitle";
import Button from "../../components/button";
import { Activity, Download, Eye, Filter, Package, Plus } from "lucide-react";
import StatsGrid from "../../components/statsGrid";
import SearchInput from "../../components/searchInput";
import FilterSelect from "../../components/filterSelect";
import TablePagination from "../../components/tablePagination";
import ProductTable from "./components/productTable";
import { products } from "../../data/products";
import { categories } from "../../data/shared";

export default function Products() {
  const {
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
  } = useDataTable({
    data: products,
    searchKeys: ["name", "sku"],
    filterConfig: {
      category: categories,
      status: ["Active", "Draft"],
    },
    initialSort: "name",
    pageSize: 20,
  });

  const [showExport, setShowExport] = useState(false);

  const productStats = [
    { label: "Total products", value: "2,400", change: "12.8%", icon: Package },
    { label: "Active products", value: "2,133", change: "8.2%", icon: Eye },
    { label: "Low stock", value: "48", change: "4.6%", up: false, icon: Activity },
    { label: "Categories", value: "12", change: "2 new", icon: Filter },
  ];

  return (
    <>
      <PageTitle
        eyebrow="CATALOG"
        title="Products"
        desc="Manage your product catalog, inventory and pricing."
        action={
          <Button>
            <Plus size={16} /> Add product
          </Button>
        }
      />

      <StatsGrid stats={productStats} />

      <section className="panel table-panel">
        <div className="toolbar">
          <SearchInput value={query} onChange={updateQuery} placeholder="Search products..." />

          <FilterSelect
            value={filters.category || "All"}
            onChange={(value) => updateFilter("category", value)}
            options={["All", ...categories.filter((c) => c !== "All")]}
            placeholder="Category"
          />

          <FilterSelect
            value={filters.status || "All"}
            onChange={(value) => updateFilter("status", value)}
            options={["All", "Active", "Draft"]}
            placeholder="Status"
          />

          <FilterSelect
            value={sort}
            onChange={setSort}
            options={[
              { label: "Sort: Name", value: "name" },
              { label: "Sort: Price", value: "price" },
              { label: "Sort: Stock", value: "stock" },
            ]}
            placeholder="Sort"
          />

          <Button secondary onClick={() => setShowExport(!showExport)}>
            <Download size={15} /> Export
          </Button>
        </div>

        {showExport && (
          <div className="inline-note">
            Export prepared for {filtered.length} products (demo action).
          </div>
        )}

        <ProductTable products={visible} selected={selected} onSelectionChange={toggleSelection} />

        <TablePagination
          page={page}
          pageSize={20}
          totalItems={filtered.length}
          selectedCount={selected.length}
          onPageChange={setPage}
          itemLabel="products"
          selectable
        />
      </section>
    </>
  );
}
