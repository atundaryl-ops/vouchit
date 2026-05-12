import "../styles/TabBar.css";

const TABS = [
  { id: "home",    label: "📋 Surveys" },
  { id: "rewards", label: "🎁 Rewards" },
];

export default function TabBar({ page, setPage }) {
  return (
    <div className="tab-bar">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`tab-bar__btn ${page === tab.id ? "tab-bar__btn--active" : ""}`}
          onClick={() => setPage(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
