import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  MoreHorizontal,
  Plus,
  ShoppingCart,
  Users,
} from "lucide-react";
import Button from "../../components/button";
import PageTitle from "../../components/pageTitle";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import OrderTable from "../orders/components/orderTable";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import StatsGrid from "../../components/statsGrid";
import { orders } from "../../data/orders";
import { activity } from "../../data/activity";
import "../../styles/dashboard.css";
import { useDeferredRender } from "../../hooks/useDeferredRender";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const revenue = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: 18000 + Math.round(Math.random() * 35000),
  orders: 300 + Math.round(Math.random() * 600),
}));

const chartData = {
  labels: revenue.map((item) => item.month),
  datasets: [
    {
      label: "Revenue",
      data: revenue.map((item) => item.revenue),
      borderColor: "#6558d3",
      borderWidth: 3,
      pointRadius: 0,
      tension: 0.4,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
    },
    y: {
      border: {
        display: false,
      },
      grid: {
        color: "rgba(128, 128, 128, 0.15)",
        borderDash: [3, 3],
      },
    },
  },
};

export default function Dashboard() {
  const [range, setRange] = useState("Last 12 months");
  const [expanded, setExpanded] = useState(false);
  const { ready } = useDeferredRender({ strategy: "idle" });

  const recent = orders.slice(0, 7).map((o) => ({
    ...o,
    formatted: formatDistanceToNow(new Date(o.date), { addSuffix: true }),
  }));

  const dashboardStats = [
    { label: "Total revenue", value: "$48,294", change: "12.8%", icon: ChartNoAxesCombined },
    { label: "Total orders", value: "1,284", change: "8.2%", icon: ShoppingCart },
    { label: "Total customers", value: "8,549", change: "4.6%", icon: Users },
    { label: "Avg. order value", value: "$37.61", change: "2.1%", up: false, icon: Activity },
  ];

  return (
    <>
      <PageTitle
        eyebrow="MONDAY, DECEMBER 2, 2026"
        title="Good evening, Dev"
        desc="Here's what's happening with your store today."
        action={
          <>
            <Button secondary onClick={() => setRange("Last 30 days")}>
              <CalendarDays size={16} /> {range}
              <ChevronDown size={14} />
            </Button>
            <Button>
              <Plus size={16} /> Add product
            </Button>
          </>
        }
      />
      <StatsGrid stats={dashboardStats} />
      <div className="dashboard-grid">
        <section className="panel revenue-panel">
          <div className="panel-head">
            <div>
              <h3>Revenue overview</h3>
              <p>Track your store's revenue over time</p>
            </div>
            <button
              className="selectlike"
              onClick={() =>
                setRange(range === "Last 12 months" ? "Last 30 days" : "Last 12 months")
              }
            >
              {range}
              <ChevronDown size={14} />
            </button>
          </div>
          <div className="chart">{ready && <Line data={chartData} options={chartOptions} />}</div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-head">
            <div>
              <h3>Recent activity</h3>
              <p>Latest updates from your store</p>
            </div>
            <button className="dots">
              <MoreHorizontal size={18} />
            </button>
          </div>
          {activity.slice(0, 6).map((a) => (
            <div className="activity-row" key={a.id}>
              <div className="activity-dot">
                <Activity size={15} />
              </div>
              <div>
                <b>{a.title}</b>
                <small>{a.detail}</small>
                <small className="muted">{a.time}</small>
              </div>
            </div>
          ))}
        </section>
      </div>
      <section className="panel table-panel">
        <div className="panel-head">
          <div>
            <h3>Recent orders</h3>
            <p>You have {orders.length} orders in total</p>
          </div>
          <Button secondary onClick={() => setExpanded(!expanded)}>
            {" "}
            {expanded ? "Show less" : "View all orders"} <ArrowUpRight size={15} />
          </Button>
        </div>
        <OrderTable rows={expanded ? orders.slice(0, 18) : recent} />
      </section>
    </>
  );
}
