import Stat from "./stat";

export default function StatsGrid({ stats }) {
  return (
    <div className="stats-grid compact">
      {stats.map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
    </div>
  );
}
