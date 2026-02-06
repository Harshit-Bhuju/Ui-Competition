export const users = [
  { id: 1, name: "Alex Rivera", age: 16, status: "Stressed", streak: 4 },
  { id: 2, name: "Jordan Lee", age: 15, status: "Calm", streak: 12 },
  { id: 3, name: "Sam Taylor", age: 17, status: "Anxious", streak: 1 },
];

export const moods = [
  { id: "anxious", label: "Anxious", color: "#EF4444", intensity: 80 },
  { id: "stressed", label: "Stressed", color: "#F59E0B", intensity: 60 },
  { id: "neutral", label: "Okay", color: "#6B7280", intensity: 40 },
  { id: "calm", label: "Calm", color: "#3B82F6", intensity: 20 },
  { id: "zen", label: "Zen", color: "#8B5CF6", intensity: 10 },
];

export const metrics = {
  doomscrolling: {
    before: { hours: 4.5, label: "Daily Avg" },
    after: { hours: 1.2, label: "With MindBloom" },
  },
  satisfaction: {
    before: 3.2,
    after: 4.8,
  },
  users_helped: 14502,
  stress_reduction: 92,
  weeklyStress: [
    { day: "Mon", level: 60 },
    { day: "Tue", level: 80 },
    { day: "Wed", level: 40 },
    { day: "Thu", level: 90 },
    { day: "Fri", level: 30 },
    { day: "Sat", level: 20 },
    { day: "Sun", level: 15 },
  ],
};

export const tips = [
  "Take a 5-minute breathing break.",
  "Step outside and look at the sky.",
  "Drink a glass of water slowly.",
  "Stretch your shoulders and neck.",
];
