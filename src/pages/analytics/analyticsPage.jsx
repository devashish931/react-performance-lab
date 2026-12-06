import { Activity, ArrowDownRight, CalendarDays, ChartNoAxesCombined, Eye } from "lucide-react";
import Button from "../../components/button";
import PageTitle from "../../components/pageTitle";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useState } from "react";
import StatsGrid from "../../components/statsGrid";

const revenue = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: 18000 + Math.round(Math.random() * 35000),
  orders: 300 + Math.round(Math.random() * 600),
}));

const analyticsStats = [
  { label: "Gross sales", value: "$128,430", change: "18.4%", icon: ChartNoAxesCombined },
  { label: "Conversion rate", value: "3.42%", change: "0.8%", icon: Activity },
  { label: "Sessions", value: "42,891", change: "14.2%", icon: Eye },
  { label: "Refund rate", value: "1.8%", change: "0.3%", up: false, icon: ArrowDownRight },
];

export default function Analytics() {
  const [metric, setMetric] = useState("revenue");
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
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey={metric} fill="#6558d3" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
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
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Direct", value: 42 },
                    { name: "Social", value: 28 },
                    { name: "Search", value: 20 },
                    { name: "Referral", value: 10 },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {["#6558d3", "#9b91eb", "#c3bdf6", "#e6e3fc"].map((c, i) => (
                    <Cell key={i} fill={c} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </>
  );
}
