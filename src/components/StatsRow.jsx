import "../styles/StatsRow.css";

export default function StatsRow({ completedCount, totalEarned, redeemedCount }) {
  const stats = [
    { label: "Surveys done",      val: completedCount,            icon: "✅" },
    { label: "Points earned",     val: totalEarned.toLocaleString(), icon: "⭐" },
    { label: "Rewards redeemed",  val: redeemedCount,             icon: "🎁" },
  ];

  return (
    <div className="stats-row">
      {stats.map((stat) => (
        <div key={stat.label} className="stats-card">
          <div className="stats-card__icon">{stat.icon}</div>
          <div className="stats-card__value">{stat.val}</div>
          <div className="stats-card__label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
