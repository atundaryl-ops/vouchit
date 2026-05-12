import REWARDS from "../data/rewards";
import CATEGORY_COLORS from "../constants/colors";
import "../styles/RewardsPage.css";

export default function RewardsPage({ points, redeemed, onRedeem }) {
  return (
    <>
      {/* Balance banner */}
      <div className="rewards-balance">
        <div>
          <p className="rewards-balance__label">Your balance</p>
          <p className="rewards-balance__amount">
            {points.toLocaleString()}{" "}
            <span className="rewards-balance__unit">points</span>
          </p>
        </div>
        <div className="rewards-balance__icon">⭐</div>
      </div>

      {/* Reward cards */}
      <div className="rewards-grid">
        {REWARDS.map((reward) => {
          const canRedeem  = points >= reward.points;
          const isRedeemed = redeemed.includes(reward.id);
          const fillPct    = Math.min(100, Math.round((points / reward.points) * 100));

          // Pick border color based on state
          const borderColor = isRedeemed ? "#2d6a2d" : canRedeem ? "#2a2a3a" : "#1e1e2a";

          return (
            <div
              key={reward.id}
              className={`reward-card ${isRedeemed ? "reward-card--redeemed" : ""}`}
              style={{ border: `1px solid ${borderColor}` }}
            >
              <div className="reward-card__icon">{reward.icon}</div>

              <p
                className="reward-card__category"
                style={{ color: CATEGORY_COLORS[reward.category] || "#888" }}
              >
                {reward.category}
              </p>

              <p className="reward-card__title">{reward.title}</p>
              <p className="reward-card__value">{reward.value}</p>

              <div className="reward-card__footer">
                <span className={`reward-card__pts ${canRedeem ? "reward-card__pts--available" : "reward-card__pts--locked"}`}>
                  {reward.points.toLocaleString()} pts
                </span>

                <button
                  disabled={isRedeemed || !canRedeem}
                  onClick={() => !isRedeemed && onRedeem(reward)}
                  className={`reward-card__redeem-btn ${
                    isRedeemed  ? "reward-card__redeem-btn--redeemed"  :
                    canRedeem   ? "reward-card__redeem-btn--available" :
                                  "reward-card__redeem-btn--locked"
                  }`}
                >
                  {isRedeemed ? "✓ Got it" : canRedeem ? "Redeem" : "Locked"}
                </button>
              </div>

              {/* Progress bar shown only when locked */}
              {!canRedeem && !isRedeemed && (
                <div className="reward-card__progress-track">
                  <div className="reward-card__progress-fill" style={{ width: `${fillPct}%` }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
