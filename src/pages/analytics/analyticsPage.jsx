import { Activity, ArrowDownRight, CalendarDays, ChartNoAxesCombined, Eye } from "lucide-react";
import Button from "../../components/button";
import PageTitle from "../../components/pageTitle";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useState } from "react";
import StatsGrid from "../../components/statsGrid";
import { Bar, Pie } from "react-chartjs-2";

const revenue = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: 18000 + Math.round(Math.random() * 35000),
  orders: 300 + Math.round(Math.random() * 600),
}));

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const revenueChartoptions = {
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
    },
    y: {
      beginAtZero: true,
      grid: {
        drawBorder: false,
      },
    },
  },
};

const trafficChartoptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: "bottom",
    },
    tooltip: {
      enabled: true,
      callbacks: {
        label: (context) => `${context.label}: ${context.raw}%`,
      },
    },
  },
};

const analyticsStats = [
  { label: "Gross sales", value: "$128,430", change: "18.4%", icon: ChartNoAxesCombined },
  { label: "Conversion rate", value: "3.42%", change: "0.8%", icon: Activity },
  { label: "Sessions", value: "42,891", change: "14.2%", icon: Eye },
  { label: "Refund rate", value: "1.8%", change: "0.3%", up: false, icon: ArrowDownRight },
];

export default function Analytics() {
  const [metric, setMetric] = useState("revenue");

  const revenueChartData = {
    labels: revenue.map((item) => item.month),
    datasets: [
      {
        label: metric,
        data: revenue.map((item) => item[metric]),
        backgroundColor: "#6558d3",
        borderRadius: 5,
        borderSkipped: false,
        barPercentage: 0.65,
      },
    ],
  };

  const trafficSourceData = {
    labels: ["Direct", "Social", "Search", "Referral"],
    datasets: [
      {
        data: [42, 28, 20, 10],
        backgroundColor: ["#6558d3", "#9b91eb", "#c3bdf6", "#e6e3fc"],
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  return (
    <>
      <PageTitle
        eyebrow="INSIGHTS"
        title="Analytics"
        desc="A deeper look at how your store is performing."
        action={
          <Button secondary>
            <CalendarDays size={16} /> Last 30 days
          </Button>
        }
      />
      <StatsGrid stats={analyticsStats} />
      <div className="dashboard-grid">
        <section className="panel revenue-panel">
          <div className="panel-head">
            <div>
              <h3>Performance</h3>
              <p>Compare key store metrics</p>
            </div>
            <select value={metric} onChange={(e) => setMetric(e.target.value)}>
              <option value="revenue">Revenue</option>
              <option value="orders">Orders</option>
            </select>
          </div>
          <div className="chart">
            <div style={{ width: "100%", height: 300 }}>
              <Bar data={revenueChartData} options={revenueChartoptions} />
            </div>
          </div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-head">
            <div>
              <h3>Sales by channel</h3>
              <p>Where customers find you</p>
            </div>
          </div>
          <div className="chart">
            <div style={{ width: "100%", height: 250 }}>
              <Pie data={trafficSourceData} options={trafficChartoptions} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
