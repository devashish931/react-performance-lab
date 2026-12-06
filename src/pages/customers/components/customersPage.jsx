import { Activity, ChartNoAxesCombined, MoreHorizontal, Plus, Search, Users } from "lucide-react";
import Button from "../../../components/button";
import PageTitle from "../../../components/pageTitle";
import StatsGrid from "../../../components/statsGrid";
import SearchInput from "../../../components/searchInput";
import { useDataTable } from "../../../hooks/useDataTable";
import FilterSelect from "../../../components/filterSelect";
import TablePagination from "../../../components/tablePagination";
import CustomerTable from "../customerTable";
import { customers } from "../../../data/customers";

export default function Customers() {
  const { query, updateQuery, sort, setSort, page, setPage, filtered } = useDataTable({
    data: customers,
    searchKeys: ["name", "email"],
    initialSort: "name",
    pageSize: 20,
  });

  const customerStats = [
    { label: "All customers", value: "8,549", change: "4.6%", icon: Users },
    { label: "Returning", value: "32.8%", change: "3.1%", icon: Activity },
    { label: "Avg. lifetime value", value: "$284", change: "6.7%", icon: ChartNoAxesCombined },
    { label: "New this month", value: "428", change: "11.2%", icon: Plus },
  ];

  return (
    <>
      <PageTitle
        eyebrow="RELATIONSHIPS"
        title="Customers"
        desc="Understand your audience and customer lifetime value."
        action={
          <Button>
            <Plus size={16} /> Add customer
          </Button>
        }
      />
      <StatsGrid stats={customerStats} />
      <section className="panel table-panel">
        <div className="toolbar">
          <SearchInput value={query} onChange={updateQuery} />
          <FilterSelect
            value={sort}
            onChange={setSort}
            options={[
              {
                value: "name",
                label: "name",
              },
              {
                value: "spent",
                label: "Lifetime spend",
              },
              {
                value: "orders",
                label: "Orders",
              },
            ]}
            placeholder="Sort"
          />
        </div>
        <CustomerTable rows={filtered} />
        <TablePagination
          page={page}
          pageSize={20}
          totalItems={customers.length}
          onPageChange={setPage}
          itemLabel="Customers"
        />
      </section>
    </>
  );
}
