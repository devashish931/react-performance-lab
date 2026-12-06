import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Stat({ label, value, change, up = true, icon: Icon }) {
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
