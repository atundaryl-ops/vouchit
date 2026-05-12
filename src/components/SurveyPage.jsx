import CATEGORY_COLORS from "../constants/colors";
import "../styles/SurveyPage.css";

export default function SurveyPage({
  activeSurvey,
  currentQ,
  currentQuestion,
  currentAnswer,
  progress,
  canProceed,
  onBack,
  onAnswer,
  onNext,
}) {
  const isLastQuestion = currentQ === activeSurvey.questions.length - 1;

  return (
    <div className="survey-page">
      {/* Back */}
      <button className="survey-page__back-btn" onClick={onBack}>
        ← Back
      </button>

      {/* Progress header */}
      <div className="survey-page__progress-header">
        <span className="survey-page__progress-count">
          {currentQ + 1} of {activeSurvey.questions.length}
        </span>
        <span
          className="survey-page__progress-pts"
          style={{ color: CATEGORY_COLORS[activeSurvey.category] || "#7c6ff7" }}
        >
          +{activeSurvey.points} pts
        </span>
      </div>

      {/* Progress bar */}
      <div className="survey-page__progress-track">
        <div className="survey-page__progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Question */}
      <h2 className="survey-page__question">{currentQuestion.text}</h2>

      {/* Single choice */}
      {currentQuestion.type === "single" && (
        <div className="option-list">
          {currentQuestion.options.map((opt) => (
            <button
              key={opt}
              className={`option-btn ${currentAnswer === opt ? "option-btn--selected" : ""}`}
              onClick={() => onAnswer(currentQuestion.id, opt, "single")}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Multi select */}
      {currentQuestion.type === "multi" && (
        <div className="option-list">
          <p className="multi-hint">Select all that apply</p>
          {currentQuestion.options.map((opt) => {
            const selected = (currentAnswer || []).includes(opt);
            return (
              <button
                key={opt}
                className={`option-btn ${selected ? "option-btn--selected" : ""}`}
                onClick={() => onAnswer(currentQuestion.id, opt, "multi")}
              >
                <span className={`option-btn__checkbox ${selected ? "option-btn__checkbox--checked" : ""}`}>
                  {selected ? "✓" : ""}
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Scale */}
      {currentQuestion.type === "scale" && (
        <>
          <div className="scale-buttons">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                className={`scale-btn ${currentAnswer === n ? "scale-btn--selected" : ""}`}
                onClick={() => onAnswer(currentQuestion.id, n, "scale")}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="scale-labels">
            <span>Not at all</span>
            <span>Extremely</span>
          </div>
        </>
      )}

      {/* Next / Submit */}
      <button
        className={`survey-page__next-btn ${canProceed ? "survey-page__next-btn--ready" : "survey-page__next-btn--disabled"}`}
        onClick={onNext}
        disabled={!canProceed}
      >
        {isLastQuestion ? "Submit & Earn Points 🎉" : "Next Question →"}
      </button>
    </div>
  );
}
