import SURVEYS from "../data/surveys";
import CATEGORY_COLORS from "../constants/colors";
import "../styles/SurveyList.css";

export default function SurveyList({ availableSurveys, completedSurveys, onStart }) {
  return (
    <>
      {/* Empty state */}
      {availableSurveys.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__icon">🎊</div>
          <p className="empty-state__title">You've completed all surveys!</p>
          <p className="empty-state__sub">Check back soon for new ones. Redeem your points!</p>
        </div>
      )}

      {/* Available surveys */}
      {availableSurveys.map((survey) => (
        <div key={survey.id} className="survey-card">
          <div className="survey-card__top">
            <div>
              <span
                className="survey-card__category-badge"
                style={{
                  background: `${CATEGORY_COLORS[survey.category]}22`,
                  color: CATEGORY_COLORS[survey.category],
                }}
              >
                {survey.category}
              </span>
              <h3 className="survey-card__title">{survey.title}</h3>
            </div>
            <div>
              <div className="survey-card__points-value">+{survey.points}</div>
              <div className="survey-card__points-label">points</div>
            </div>
          </div>

          <div className="survey-card__bottom">
            <div className="survey-card__meta">
              <span>⏱ {survey.duration}</span>
              <span>❓ {survey.questions.length} questions</span>
            </div>
            <button className="survey-card__start-btn" onClick={() => onStart(survey)}>
              Start →
            </button>
          </div>
        </div>
      ))}

      {/* Completed surveys */}
      {completedSurveys.length > 0 && (
        <div className="completed-section">
          <p className="completed-section__label">Completed</p>
          {SURVEYS.filter((s) => completedSurveys.includes(s.id)).map((survey) => (
            <div key={survey.id} className="completed-item">
              <span>{survey.title}</span>
              <span className="completed-item__check">✓ Done</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
