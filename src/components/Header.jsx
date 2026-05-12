import "../styles/Header.css";

export default function Header({ points, animPoints }) {
  return (
    <div className="header">
      <div>
        <h1 className="header__brand-name">VouchIt</h1>
        <p className="header__brand-sub">Your opinion earns rewards</p>
      </div>

      <div className={`header__points-badge ${animPoints ? "header__points-badge--anim" : ""}`}>
        <span className="header__points-icon">⭐</span>
        <span className="header__points-value">{points.toLocaleString()}</span>
        <span className="header__points-label">pts</span>
      </div>
    </div>
  );
}
