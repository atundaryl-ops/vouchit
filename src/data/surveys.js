const SURVEYS = [
  {
    id: 1,
    title: "Consumer Shopping Habits",
    category: "Lifestyle",
    points: 150,
    duration: "5 min",
    questions: [
      { id: 1, text: "How often do you shop online?", type: "single", options: ["Daily", "Weekly", "Monthly", "Rarely"] },
      { id: 2, text: "What factors influence your purchase decisions?", type: "multi", options: ["Price", "Quality", "Brand", "Reviews", "Convenience"] },
      { id: 3, text: "How satisfied are you with online shopping experiences overall?", type: "scale", min: 1, max: 5 },
      { id: 4, text: "What device do you primarily use for online shopping?", type: "single", options: ["Mobile phone", "Tablet", "Laptop", "Desktop"] },
    ],
  },
  {
    id: 2,
    title: "Food & Dining Preferences",
    category: "Food",
    points: 200,
    duration: "7 min",
    questions: [
      { id: 1, text: "How many times per week do you dine out?", type: "single", options: ["0–1", "2–3", "4–5", "Daily"] },
      { id: 2, text: "Which cuisines do you enjoy most?", type: "multi", options: ["Filipino", "Japanese", "Italian", "American", "Chinese", "Indian"] },
      { id: 3, text: "Rate your interest in trying new restaurants", type: "scale", min: 1, max: 5 },
      { id: 4, text: "How important is healthy eating to you?", type: "single", options: ["Very important", "Somewhat important", "Neutral", "Not important"] },
      { id: 5, text: "Do you use food delivery apps?", type: "single", options: ["Yes, regularly", "Yes, occasionally", "Rarely", "Never"] },
    ],
  },
  {
    id: 3,
    title: "Technology & Gadgets",
    category: "Tech",
    points: 175,
    duration: "6 min",
    questions: [
      { id: 1, text: "How often do you upgrade your smartphone?", type: "single", options: ["Every year", "Every 2 years", "Every 3+ years", "When it breaks"] },
      { id: 2, text: "Which tech brands do you trust?", type: "multi", options: ["Apple", "Samsung", "Google", "Xiaomi", "Sony", "Other"] },
      { id: 3, text: "Rate your overall satisfaction with current tech products", type: "scale", min: 1, max: 5 },
      { id: 4, text: "Are you interested in smart home devices?", type: "single", options: ["Very interested", "Somewhat interested", "Not sure", "Not interested"] },
    ],
  },
  {
    id: 4,
    title: "Health & Wellness",
    category: "Health",
    points: 225,
    duration: "8 min",
    questions: [
      { id: 1, text: "How many days per week do you exercise?", type: "single", options: ["0", "1–2", "3–4", "5+"] },
      { id: 2, text: "Which wellness activities do you practice?", type: "multi", options: ["Yoga", "Meditation", "Running", "Gym", "Swimming", "Cycling"] },
      { id: 3, text: "Rate your current overall health", type: "scale", min: 1, max: 5 },
      { id: 4, text: "How much do you spend on health products monthly?", type: "single", options: ["Under ₱500", "₱500–₱2000", "₱2000–₱5000", "Over ₱5000"] },
    ],
  },
  {
    id: 5,
    title: "Entertainment & Media",
    category: "Entertainment",
    points: 125,
    duration: "4 min",
    questions: [
      { id: 1, text: "How many hours of TV/streaming do you watch daily?", type: "single", options: ["Less than 1", "1–2", "3–4", "5+"] },
      { id: 2, text: "Which streaming platforms do you use?", type: "multi", options: ["Netflix", "Disney+", "HBO", "YouTube Premium", "Apple TV+", "Viu"] },
      { id: 3, text: "Rate the quality of content available today", type: "scale", min: 1, max: 5 },
    ],
  },
];

export default SURVEYS;
