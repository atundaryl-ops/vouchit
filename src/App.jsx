import useAppState      from "./hooks/useAppState";
import Toast            from "./components/Toast";
import Header           from "./components/Header";
import StatsRow         from "./components/StatsRow";
import TabBar           from "./components/TabBar";
import SurveyList       from "./components/SurveyList";
import SurveyPage       from "./components/SurveyPage";
import RewardsPage      from "./components/RewardsPage";
import "./styles/global.css";

export default function App() {
  const state = useAppState();

  return (
    <div>
      {/* Global toast notification */}
      <Toast toast={state.toast} />

      {/* ── Active survey (full-screen question flow) ── */}
      {state.page === "survey" && state.activeSurvey && (
        <SurveyPage
          activeSurvey={state.activeSurvey}
          currentQ={state.currentQ}
          currentQuestion={state.currentQuestion}
          currentAnswer={state.currentAnswer}
          progress={state.progress}
          canProceed={state.canProceed}
          onBack={() => state.setPage("home")}
          onAnswer={state.handleAnswer}
          onNext={state.nextQuestion}
        />
      )}

      {/* ── Main dashboard (home + rewards tabs) ── */}
      {state.page !== "survey" && (
        <div className="app-wrapper">
          <Header
            points={state.points}
            animPoints={state.animPoints}
          />

          <StatsRow
            completedCount={state.completedSurveys.length}
            totalEarned={state.totalEarned}
            redeemedCount={state.redeemed.length}
          />

          <TabBar
            page={state.page}
            setPage={state.setPage}
          />

          {state.page === "home" && (
            <SurveyList
              availableSurveys={state.availableSurveys}
              completedSurveys={state.completedSurveys}
              onStart={state.startSurvey}
            />
          )}

          {state.page === "rewards" && (
            <RewardsPage
              points={state.points}
              redeemed={state.redeemed}
              onRedeem={state.redeemReward}
            />
          )}
        </div>
      )}
    </div>
  );
}
