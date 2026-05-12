import { useState } from "react";
import SURVEYS from "../data/surveys";

const INITIAL_POINTS = 320;

export default function useAppState() {
  const [page, setPage]                     = useState("home");
  const [activeSurvey, setActiveSurvey]     = useState(null);
  const [currentQ, setCurrentQ]             = useState(0);
  const [answers, setAnswers]               = useState({});
  const [points, setPoints]                 = useState(INITIAL_POINTS);
  const [completedSurveys, setCompletedSurveys] = useState([]);
  const [redeemed, setRedeemed]             = useState([]);
  const [toast, setToast]                   = useState(null);
  const [animPoints, setAnimPoints]         = useState(false);

  // ── Toast ────────────────────────────────────────────────────────────────
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Survey actions ───────────────────────────────────────────────────────
  const startSurvey = (survey) => {
    setActiveSurvey(survey);
    setCurrentQ(0);
    setAnswers({});
    setPage("survey");
  };

  const handleAnswer = (qId, value, type) => {
    if (type === "multi") {
      const prev = answers[qId] || [];
      const next = prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value];
      setAnswers({ ...answers, [qId]: next });
    } else {
      setAnswers({ ...answers, [qId]: value });
    }
  };

  const nextQuestion = () => {
    if (currentQ < activeSurvey.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      const earned = activeSurvey.points;
      setPoints((p) => p + earned);
      setCompletedSurveys((c) => [...c, activeSurvey.id]);
      setAnimPoints(true);
      setTimeout(() => setAnimPoints(false), 1000);
      showToast(`+${earned} points earned! 🎉`);
      setPage("home");
    }
  };

  // ── Reward actions ───────────────────────────────────────────────────────
  const redeemReward = (reward) => {
    if (points >= reward.points) {
      setPoints((p) => p - reward.points);
      setRedeemed((r) => [...r, reward.id]);
      showToast(`${reward.title} redeemed! Check your email.`);
    } else {
      showToast(`Not enough points. Need ${reward.points - points} more.`, "error");
    }
  };

  // ── Derived values ───────────────────────────────────────────────────────
  const currentQuestion  = activeSurvey?.questions[currentQ] ?? null;
  const currentAnswer    = currentQuestion ? answers[currentQuestion.id] : null;
  const progress         = activeSurvey
    ? ((currentQ + 1) / activeSurvey.questions.length) * 100
    : 0;
  const canProceed       =
    currentAnswer !== undefined &&
    currentAnswer !== null &&
    (Array.isArray(currentAnswer) ? currentAnswer.length > 0 : true);
  const availableSurveys = SURVEYS.filter((s) => !completedSurveys.includes(s.id));
  const totalEarned      = completedSurveys.reduce(
    (acc, id) => acc + (SURVEYS.find((s) => s.id === id)?.points ?? 0),
    0
  );

  return {
    // state
    page, setPage,
    activeSurvey,
    currentQ,
    answers,
    points,
    completedSurveys,
    redeemed,
    toast,
    animPoints,
    // derived
    currentQuestion,
    currentAnswer,
    progress,
    canProceed,
    availableSurveys,
    totalEarned,
    // actions
    showToast,
    startSurvey,
    handleAnswer,
    nextQuestion,
    redeemReward,
  };
}
