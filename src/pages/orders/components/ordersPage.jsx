import PageTitle from "../../../components/pageTitle";
import Button from "../../../components/button";
import StatsGrid from "../../../components/statsGrid";
import OrderTable from "../orderTable";
import TablePagination from "../../../components/tablePagination";
import { useDataTable } from "../../../hooks/useDataTable";
import FilterSelect from "../../../components/filterSelect";
import { Activity, ArrowDownRight, CalendarDays, Download, ShoppingCart } from "lucide-react";
import SearchInput from "../../../components/searchInput";
import { orders } from "../../../data/orders";

export default function Orders() {
  const { query, updateQuery, sort, setSort, page, setPage, filtered } = useDataTable({
    data: orders,
    searchKeys: ["name", "customer"],
    initialSort: "date",
    pageSize: 20,
  });

  const orderStats = [
    { label: "Total orders", value: "900", change: "8.2%", icon: ShoppingCart },
    { label: "Paid", value: "612", change: "12.1%", icon: Activity },
    { label: "Pending", value: "143", change: "3.2%", up: false, icon: CalendarDays },
    { label: "Refunded", value: "24", change: "1.4%", up: false, icon: ArrowDownRight },
  ];

  return (
    <>
      <PageTitle
        eyebrow="SALES"
        title="Orders"
        desc="View and manage customer orders."
        action={
          <Button secondary>
            <Download size={16} /> Export orders
          </Button>
        }
      />
      <StatsGrid stats={orderStats} />
      <section className="panel table-panel">
        <div className="toolbar">
          <SearchInput value={query} onChange={updateQuery} placeholder="Search orders..." />
          <FilterSelect
            value={sort}
            onChange={setSort}
            options={["All", , "Paid", , "Pending", , "Refunded", , "Cancelled"]}
            placeholder="Sort"
          />
        </div>
        <OrderTable rows={filtered} />
        <TablePagination
          page={page}
          pageSize={20}
          totalItems={orders.length}
          onPageChange={setPage}
          itemLabel="orders"
        />
      </section>
    </>
  );
}
