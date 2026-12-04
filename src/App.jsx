import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Routes, Route, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Download,
  Filter,
  ChevronDown,
  Menu,
  X,
  Eye,
  Trash2,
  Edit,
  CalendarDays,
  Command,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { products, orders, customers, activity, categories } from "./data";
import { format, formatDistanceToNow } from "date-fns";
import _ from "lodash";
import axios from "axios";
import { v4 as uuid } from "uuid";

const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
const nav = [
  ["Overview", LayoutDashboard, "/"],
  ["Products", Package, "/products"],
  ["Orders", ShoppingCart, "/orders"],
  ["Customers", Users, "/customers"],
  ["Analytics", ChartNoAxesCombined, "/analytics"],
];
function App() {
  const [collapsed, setCollapsed] = useState(false),
    [globalSearch, setGlobalSearch] = useState(""),
    [notice, setNotice] = useState(false);
  const location = useLocation();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.title = "Northstar | " + (nav.find((n) => n[2] === location.pathname)?.[0] || "Admin");
  }, [location]);
  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
        <div className="brand">
          <div className="brandmark">N</div>
          {!collapsed && (
            <span>
              northstar<span className="muted"> commerce</span>
            </span>
          )}
        </div>
        <div className="workspace">
          <div className="avatar">NS</div>
          {!collapsed && (
            <div>
              <b>Northstar Store</b>
              <small>Pro plan</small>
            </div>
          )}
          <ChevronDown size={15} />
        </div>
        <div className="navlabel">{!collapsed && "WORKSPACE"}</div>
        <nav>
          {nav.map(([label, Icon, path]) => (
            <NavLink key={path} to={path} end={path === "/"} title={label}>
              <Icon size={18} />
              {!collapsed && label}
              {!collapsed && path === "/orders" && <span className="navcount">8</span>}
            </NavLink>
          ))}
        </nav>
        <div className="navlabel">{!collapsed && "PREFERENCES"}</div>
        <nav>
          <a onClick={() => setDark(!dark)}>
            <Settings size={18} />
            {!collapsed && "Settings"}
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="avatar">DT</div>
          {!collapsed && (
            <div>
              <b>Dev Trehan</b>
              <small>Administrator</small>
            </div>
          )}
          <MoreHorizontal size={18} />
        </div>
      </aside>
      <main className="main">
        <header>
          <button className="iconbtn" onClick={() => setCollapsed(!collapsed)}>
            <Menu size={18} />
          </button>
          <div className="crumb">
            Workspace <span>/</span>{" "}
            <b>{nav.find((n) => n[2] === location.pathname)?.[0] || "Admin"}</b>
          </div>
          <div className="header-actions">
            <div className="global-search">
              <Search size={16} />
              <input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search anything..."
              />
              <kbd>⌘ K</kbd>
            </div>
            <button className="iconbtn" onClick={() => setNotice(!notice)}>
              <Bell size={18} />
              <i />
            </button>
            <div className="avatar">DT</div>
          </div>
        </header>
        {notice && <div className="toast">You're all caught up. No new notifications.</div>}
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
function PageTitle({ eyebrow, title, desc, action }) {
  return (
    <div className="page-title">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}
function Button({ children, secondary = false, onClick }) {
  return (
    <button className={secondary ? "btn secondary" : "btn"} onClick={onClick}>
      {children}
    </button>
  );
}
function Stat({ label, value, change, up = true, icon: Icon }) {
  return (
    <div className="stat">
      <div className="stat-top">
        <span>{label}</span>
        <span className="stat-icon">
          <Icon size={17} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        <span className={up ? "positive" : "negative"}>
          {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {change}
        </span>
        <span>vs last month</span>
      </div>
    </div>
  );
}
const revenue = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  revenue: 18000 + Math.round(Math.random() * 35000),
  orders: 300 + Math.round(Math.random() * 600),
}));
function Dashboard() {
  const [range, setRange] = useState("Last 12 months");
  const [expanded, setExpanded] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);
  const recent = orders.slice(0, 7).map((o) => ({
    ...o,
    formatted: formatDistanceToNow(new Date(o.date), { addSuffix: true }),
  }));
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
      <div className="stats-grid">
        <Stat label="Total revenue" value="$48,294" change="12.8%" icon={ChartNoAxesCombined} />
        <Stat label="Total orders" value="1,284" change="8.2%" icon={ShoppingCart} />
        <Stat label="Total customers" value="8,549" change="4.6%" icon={Users} />
        <Stat label="Avg. order value" value="$37.61" change="2.1%" up={false} icon={Activity} />
      </div>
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
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6558d3"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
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
function OrderTable({ rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER</th>
            <th>CUSTOMER</th>
            <th>DATE</th>
            <th>STATUS</th>
            <th>AMOUNT</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((o, i) => (
            <tr key={o.id}>
              <td>
                <b>{o.id}</b>
              </td>
              <td>
                <div className="customer-cell">
                  <div className="mini-avatar">
                    {o.customer
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </div>
                  <div>
                    {o.customer}
                    <small>{o.email}</small>
                  </div>
                </div>
              </td>
              <td>{format(new Date(o.date), "MMM dd, yyyy")}</td>
              <td>
                <span className={"status " + o.status.toLowerCase()}>{o.status}</span>
              </td>
              <td>
                <b>{money(o.amount)}</b>
              </td>
              <td>
                <button className="dots">
                  <MoreHorizontal size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Products() {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [status, setStatus] = useState("All"),
    [sort, setSort] = useState("name"),
    [page, setPage] = useState(1),
    [selected, setSelected] = useState([]),
    [show, setShow] = useState(false);
  const filtered = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) &&
        (category === "All" || p.category === category) &&
        (status === "All" || p.status === status)
    )
    .sort((a, b) => String(a[sort]).localeCompare(String(b[sort])));
  const pages = Math.ceil(filtered.length / 20);
  const visible = filtered.slice((page - 1) * 20, page * 20);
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
      <div className="stats-grid compact">
        <Stat label="Total products" value="2,400" change="12.8%" icon={Package} />
        <Stat label="Active products" value="2,133" change="8.2%" icon={Eye} />
        <Stat label="Low stock" value="48" change="4.6%" up={false} icon={Activity} />
        <Stat label="Categories" value="12" change="2 new" icon={Filter} />
      </div>
      <section className="panel table-panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search products..."
            />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option>{c}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Active</option>
            <option>Draft</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Sort: Name</option>
            <option value="price">Sort: Price</option>
            <option value="stock">Sort: Stock</option>
          </select>
          <Button secondary onClick={() => setShow(!show)}>
            <Download size={15} /> Export
          </Button>
        </div>
        {show && (
          <div className="inline-note">
            Export prepared for {filtered.length} products (demo action).
          </div>
        )}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    onChange={(e) => setSelected(e.target.checked ? visible.map((p) => p.id) : [])}
                  />
                </th>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => (
                <tr key={p.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(p.id)}
                      onChange={(e) =>
                        setSelected(
                          e.target.checked
                            ? [...selected, p.id]
                            : selected.filter((id) => id !== p.id)
                        )
                      }
                    />
                  </td>
                  <td>
                    <div className="product-cell">
                      <img src={p.image} />
                      <div>
                        <b>{p.name}</b>
                        <small>{p.sales} sales</small>
                      </div>
                    </div>
                  </td>
                  <td>{p.sku}</td>
                  <td>{p.category}</td>
                  <td>
                    <b>{money(p.price)}</b>
                  </td>
                  <td>{p.stock} units</td>
                  <td>
                    <span className={"status " + p.status.toLowerCase()}>{p.status}</span>
                  </td>
                  <td>
                    <button className="dots">
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>
            Showing {(page - 1) * 20 + 1}–{Math.min(page * 20, filtered.length)} of{" "}
            {filtered.length} products · {selected.length} selected
          </span>
          <div>
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <b>
              {page} / {pages || 1}
            </b>
            <button disabled={page >= pages} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
function Orders() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const rows = orders
    .filter(
      (o) =>
        (o.id.toLowerCase().includes(q.toLowerCase()) ||
          o.customer.toLowerCase().includes(q.toLowerCase())) &&
        (filter === "All" || o.status === filter)
    )
    .slice((page - 1) * 25, page * 25);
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
      <div className="stats-grid compact">
        <Stat label="Total orders" value="900" change="8.2%" icon={ShoppingCart} />
        <Stat label="Paid" value="612" change="12.1%" icon={Activity} />
        <Stat label="Pending" value="143" change="3.2%" up={false} icon={CalendarDays} />
        <Stat label="Refunded" value="24" change="1.4%" up={false} icon={ArrowDownRight} />
      </div>
      <section className="panel table-panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search order or customer..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {["All", "Paid", "Pending", "Refunded", "Cancelled"].map((x) => (
              <option>{x}</option>
            ))}
          </select>
        </div>
        <OrderTable rows={rows} />
        <div className="pagination">
          <span>
            Page {page} · showing {rows.length} orders
          </span>
          <div>
            <button onClick={() => setPage(Math.max(1, page - 1))}>Previous</button>
            <button onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </div>
      </section>
    </>
  );
}
function Customers() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const rows = customers
    .filter((c) => (c.name + c.email).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => String(a[sort]).localeCompare(String(b[sort])))
    .slice((page - 1) * 20, page * 20);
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
      <div className="stats-grid compact">
        <Stat label="All customers" value="8,549" change="4.6%" icon={Users} />
        <Stat label="Returning" value="32.8%" change="3.1%" icon={Activity} />
        <Stat label="Avg. lifetime value" value="$284" change="6.7%" icon={ChartNoAxesCombined} />
        <Stat label="New this month" value="428" change="11.2%" icon={Plus} />
      </div>
      <section className="panel table-panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search customers..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Name</option>
            <option value="spent">Lifetime spend</option>
            <option value="orders">Orders</option>
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>ORDERS</th>
                <th>LIFETIME SPEND</th>
                <th>JOINED</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="customer-cell">
                      <div className="mini-avatar">
                        {c.name
                          .split(" ")
                          .map((x) => x[0])
                          .join("")}
                      </div>
                      <div>
                        <b>{c.name}</b>
                        <small>{c.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>{c.orders}</td>
                  <td>
                    <b>{money(c.spent)}</b>
                  </td>
                  <td>{format(new Date(c.joined), "MMM dd, yyyy")}</td>
                  <td>
                    <button className="dots">
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>Showing {rows.length} customers</span>
          <div>
            <button onClick={() => setPage(Math.max(1, page - 1))}>Previous</button>
            <button onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </div>
      </section>
    </>
  );
}
function Analytics() {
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
      <div className="stats-grid">
        <Stat label="Gross sales" value="$128,430" change="18.4%" icon={ChartNoAxesCombined} />
        <Stat label="Conversion rate" value="3.42%" change="0.8%" icon={Activity} />
        <Stat label="Sessions" value="42,891" change="14.2%" icon={Eye} />
        <Stat label="Refund rate" value="1.8%" change="0.3%" up={false} icon={ArrowDownRight} />
      </div>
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
export default App;
