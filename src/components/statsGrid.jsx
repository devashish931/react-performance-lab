import Stat from "./stat";
import "../styles/stats-grid.css";

export default function StatsGrid({ stats }) {
  return (
    <div className="stats-grid compact">
      {stats.map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
    </div>
  );
}
