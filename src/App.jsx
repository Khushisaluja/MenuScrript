import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// MENUSCRRIPT v2 — Left Nav, Dialog Onboarding, Scrripty AI
// ============================================================

const C = {
  forest: "#527706",
  forestLight: "#6a9a0a",
  forestDark: "#3d5a04",
  forestGhost: "rgba(82,119,6,0.06)",
  bg: "#FDFBF7",
  bgWarm: "#F7F3EB",
  card: "#FFFFFF",
  text: "#2C2C2C",
  textMuted: "#6B6B6B",
  textLight: "#9A9A9A",
  amber: "#C4920A",
  amberLight: "#FFF8E7",
  red: "#B85C38",
  redLight: "#FFF0EB",
  green: "#527706",
  greenLight: "#F0F5E4",
  border: "#E8E4DC",
  borderLight: "#F0EDE6",
  overlay: "rgba(0,0,0,0.35)",
};

// ─── SVG Icons ───
const I = {
  home: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 20V9.5z"/><path d="M9 21.5V13h6v8.5"/></svg>,
  calendar: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  insights: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20c2-4 5-12 9-12s5 6 9 2"/><circle cx="7" cy="14" r="1.5"/><circle cx="17" cy="10" r="1.5"/></svg>,
  user: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4.5"/><path d="M4 21c0-4 3.5-7.5 8-7.5s8 3.5 8 7.5"/></svg>,
  recipe: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8M8 11h5"/></svg>,
  swap: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 16l-4-4 4-4"/><path d="M17 8l4 4-4 4"/><path d="M3 12h18"/></svg>,
  skip: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  refresh: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 12a9 9 0 019-9 9 9 0 016.36 2.64L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 01-9 9 9 9 0 01-6.36-2.64L3 16"/><path d="M3 21v-5h5"/></svg>,
  clock: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  fire: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z"/></svg>,
  edit: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  plus: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
  check: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12l5 5L20 7"/></svg>,
  leaf: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M17 8C8 10 5.9 16.17 3.82 21.34M17 8A9 9 0 003 13c0 5 4 7 7 8l1-1"/><path d="M17 8c-4 1-7 4-8 8"/></svg>,
  arrow: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  chevDown: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg>,
  trophy: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 9H4a2 2 0 01-2-2V5h4M18 9h2a2 2 0 002-2V5h-4"/><path d="M6 2h12v7a6 6 0 11-12 0V2z"/><path d="M12 15v3M8 21h8M10 18h4"/></svg>,
  heart: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  info: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>,
  send: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>,
  camera: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  link: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
  batch: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>,
  chat: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>,
  close: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  menu: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>,
  water: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>,
  moon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  steps: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M13 4v16M7 4v16M19 4v16"/></svg>,
};

// ─── Placeholder Image ───
function PlaceholderImg({ w = 80, h = 80, label = "Meal", style = {} }) {
  const colors = {
    "Masala Oats": "#E8D5B0",
    "Dal Tadka": "#F0D68A",
    "Paneer Tikka": "#F5C882",
    "Sprout Chaat": "#C8E6A0",
    "Banana Smoothie": "#F5E6A8",
    "Poha": "#F0DC8C",
    "Idli Sambar": "#F0E8D8",
    "Rajma Rice": "#E8C0A0",
    "Roti Sabzi": "#D8E0B0",
    "Soup": "#E0D0B8",
    "Chole Rice": "#E8D0A0",
    "Biryani": "#F0D898",
    "Salad Bowl": "#C0E0A0",
    "Fruit Bowl": "#F8E0B0",
    default: "#E8E0D0",
  };
  const bg = Object.entries(colors).find(([k]) => label.includes(k))?.[1] || colors.default;
  const emoji = label.includes("Oats") ? "🥣" : label.includes("Dal") ? "🍛" : label.includes("Paneer") ? "🧀"
    : label.includes("Sprout") || label.includes("Salad") ? "🥗" : label.includes("Smoothie") || label.includes("Banana") ? "🥤"
    : label.includes("Poha") ? "🍚" : label.includes("Idli") ? "🫓" : label.includes("Rajma") || label.includes("Chole") ? "🫘"
    : label.includes("Roti") || label.includes("Chapati") ? "🫓" : label.includes("Soup") ? "🍲"
    : label.includes("Rice") || label.includes("Biryani") ? "🍚" : label.includes("Fruit") ? "🍎" : "🍽️";

  return (
    <div style={{
      width: w, height: h, borderRadius: 12, background: bg,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      flexShrink: 0, border: `1px solid rgba(0,0,0,0.05)`, ...style,
    }}>
      <span style={{ fontSize: Math.min(w, h) * 0.35 }}>{emoji}</span>
      <span style={{ fontSize: 9, color: C.textMuted, marginTop: 2, maxWidth: w - 8, textAlign: "center", lineHeight: 1.1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
}

// ─── Data ───
const todayMeals = [
  { id: 1, type: "Breakfast", time: "8:00 AM", name: "Masala Oats with Vegetables", cal: 285, prep: 15, cost: 35, protein: 9, fiber: 5, done: true },
  { id: 2, type: "Mid-Morning", time: "10:30 AM", name: "Banana Smoothie Bowl", cal: 210, prep: 5, cost: 40, protein: 6, fiber: 3, done: true },
  { id: 3, type: "Lunch", time: "1:00 PM", name: "Dal Tadka with Brown Rice", cal: 520, prep: 30, cost: 55, protein: 18, fiber: 8, done: false, current: true },
  { id: 4, type: "Snack", time: "4:30 PM", name: "Sprout Chaat with Pomegranate", cal: 165, prep: 10, cost: 30, protein: 8, fiber: 6, done: false },
  { id: 5, type: "Dinner", time: "8:00 PM", name: "Paneer Tikka with Roti & Raita", cal: 580, prep: 35, cost: 85, protein: 24, fiber: 4, done: false },
];

const weekPlan = {
  Mon: [{ name: "Poha", cal: 250, shared: true }, { name: "Dal Rice", cal: 480, batch: true }, { name: "Paneer Roti", cal: 520 }],
  Tue: [{ name: "Idli Sambar", cal: 290 }, { name: "Rajma Rice", cal: 510, shared: true }, { name: "Soup & Bread", cal: 340 }],
  Wed: [{ name: "Oats Bowl", cal: 285 }, { name: "Roti Sabzi", cal: 450, batch: true }, { name: "Salad Bowl", cal: 380 }],
  Thu: [{ name: "Smoothie Bowl", cal: 210 }, { name: "Dal Chawal", cal: 490, shared: true }, { name: "Paneer Wrap", cal: 460 }],
  Fri: [{ name: "Fruit Bowl", cal: 180 }, { name: "Chole Rice", cal: 520 }, { name: "Roti Sabzi", cal: 440, batch: true }],
  Sat: [{ name: "Poha", cal: 250 }, { name: "Biryani", cal: 580 }, { name: "Soup Bowl", cal: 320 }],
  Sun: [{ name: "Idli Chutney", cal: 270 }, { name: "Rajma Rice", cal: 510, shared: true }, { name: "Chapati Dal", cal: 460 }],
};

const nutrients = [
  { name: "Vitamin A", val: 88, status: "green" }, { name: "Vitamin C", val: 72, status: "green" },
  { name: "Vitamin D", val: 35, status: "amber" }, { name: "Vitamin B12", val: 92, status: "green" },
  { name: "Iron", val: 45, status: "amber" }, { name: "Calcium", val: 68, status: "green" },
  { name: "Zinc", val: 78, status: "green" }, { name: "Folate", val: 55, status: "amber" },
  { name: "Magnesium", val: 82, status: "green" }, { name: "Potassium", val: 30, status: "red" },
  { name: "Omega-3", val: 40, status: "amber" }, { name: "Fiber", val: 71, status: "green" },
  { name: "Vitamin E", val: 63, status: "green" }, { name: "Vitamin K", val: 48, status: "amber" },
  { name: "Selenium", val: 85, status: "green" }, { name: "Manganese", val: 90, status: "green" },
];

const recipes = [
  { name: "Masala Oats", time: 15, servings: 2, difficulty: "Easy", tags: ["Breakfast", "High Fiber"] },
  { name: "Dal Tadka", time: 30, servings: 3, difficulty: "Medium", tags: ["Lunch", "Protein Rich"] },
  { name: "Paneer Tikka", time: 25, servings: 2, difficulty: "Medium", tags: ["Dinner", "High Protein"] },
  { name: "Sprout Chaat", time: 10, servings: 1, difficulty: "Easy", tags: ["Snack", "Low Cal"] },
  { name: "Banana Smoothie", time: 5, servings: 1, difficulty: "Easy", tags: ["Breakfast", "Quick"] },
  { name: "Rajma Curry", time: 40, servings: 4, difficulty: "Medium", tags: ["Lunch", "Comfort Food"] },
  { name: "Vegetable Poha", time: 15, servings: 2, difficulty: "Easy", tags: ["Breakfast", "Light"] },
  { name: "Palak Paneer", time: 30, servings: 3, difficulty: "Medium", tags: ["Dinner", "Iron Rich"] },
];

// ─── Onboarding Steps ───
const onboardingSteps = [
  {
    id: "welcome",
    messages: [
      { text: "Hey there! I'm Scrripty 🌿 — your personal nutrition companion." },
      { text: "I'd love to get to know you a bit so I can plan meals that genuinely fit your life. This should take about 3-4 minutes.", delay: 700 },
      { text: "Ready to get started?", delay: 500 },
    ],
    options: ["Yes, let's do it!", "Tell me more about what you do", "Maybe later"],
  },
  {
    id: "name",
    messages: [{ text: "Great! First things first — what should I call you?" }],
    input: true, placeholder: "Your name",
  },
  {
    id: "household",
    messages: [{ text: "Lovely! And how many people will you be cooking for regularly?" }],
    options: ["Just me", "2 people", "3-4 (small family)", "5+ (large family)", "It varies week to week", "Other"],
  },
  {
    id: "goal",
    messages: [{ text: "What matters most to you right now when it comes to food? Pick whatever resonates." }],
    options: ["More energy throughout the day", "Better digestion & gut health", "Managing a health condition", "Eating more balanced meals", "Saving time on meal decisions", "Eating on a budget", "Exploring new cuisines", "Other"],
    multi: true,
  },
  {
    id: "conditions",
    messages: [{ text: "Do you have any health conditions I should keep in mind? This helps me tailor nutrient targets. Totally optional!" }],
    options: ["Diabetes / Prediabetes", "PCOS / Hormonal", "Thyroid condition", "High blood pressure", "Cholesterol concerns", "Anemia / Iron deficiency", "Digestive issues (IBS, etc.)", "None right now", "Prefer not to say", "Other"],
    multi: true,
  },
  {
    id: "biometrics",
    messages: [
      { text: "If you're comfortable sharing, your height and weight can help me calculate more accurate nutrition targets." },
      { text: "This is completely optional — skip anytime. I can still build a great plan without it! 💚", delay: 500 },
    ],
    biometrics: true,
  },
  {
    id: "diet",
    messages: [{ text: "What's your dietary preference?" }],
    options: ["Vegetarian", "Vegan", "Eggetarian", "Non-vegetarian", "Pescatarian", "Flexitarian", "No specific pattern", "Other"],
  },
  {
    id: "allergies",
    messages: [{ text: "Any food allergies or strong dislikes I should always avoid?" }],
    options: ["Nuts", "Dairy / Lactose", "Gluten", "Soy", "Shellfish", "No allergies", "Other"],
    multi: true,
  },
  {
    id: "religious",
    messages: [{ text: "Any religious or cultural food preferences? These aren't limitations — they're part of who you are. 🙏" }],
    options: ["Jain (no root vegetables)", "Halal", "Kosher", "Sattvic", "No onion/garlic", "Fasting days (specific)", "No specific requirements", "Other"],
  },
  {
    id: "budget",
    messages: [{ text: "What's a comfortable weekly grocery budget? I'll make sure your plan fits." }],
    options: ["Under ₹1,000/week", "₹1,000 – ₹2,000", "₹2,000 – ₹3,500", "₹3,500 – ₹5,000", "No budget concerns", "Other"],
  },
  {
    id: "cooking",
    messages: [{ text: "How much time do you usually have for cooking?" }],
    options: ["Under 15 min per meal", "15-30 minutes", "30-60 minutes", "I enjoy cooking — time isn't an issue", "It depends on the day", "Other"],
  },
  {
    id: "kitchen",
    messages: [{ text: "Last one! What do you have in your kitchen? Pick all that apply." }],
    options: ["Gas stove", "Induction", "Microwave", "Mixer / Blender", "Air fryer", "Pressure cooker", "Oven / OTG", "Instant Pot", "Other"],
    multi: true,
  },
  {
    id: "done",
    messages: [
      { text: "That was perfect — I've got everything I need! 🎉" },
      { text: "I'm putting together your first personalised meal plan right now. This is going to be good...", delay: 600 },
    ],
    final: true,
  },
];

// ─── STYLES ───
const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Nunito+Sans:ital,opsz,wght@0,6..12,300..1000;1,6..12,300..1000&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
:root{--f:${C.forest};--bg:${C.bg};--card:${C.card};--t:${C.text};--tm:${C.textMuted};--tl:${C.textLight};--b:${C.border};--bl:${C.borderLight};}
body{font-family:'Nunito Sans',sans-serif;background:var(--bg);color:var(--t);-webkit-font-smoothing:antialiased;}
.hf{font-family:'DM Serif Display',serif;}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(0.94)}to{opacity:1;transform:scale(1)}}
@keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
@keyframes dotPulse{0%,80%,100%{transform:scale(0.5);opacity:0.3}40%{transform:scale(1);opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
.au{animation:fadeUp .45s cubic-bezier(.22,1,.36,1) forwards;opacity:0}
.af{animation:fadeIn .35s ease forwards}
.as{animation:scaleIn .35s cubic-bezier(.22,1,.36,1) forwards;opacity:0}
.asl{animation:slideIn .4s cubic-bezier(.22,1,.36,1) forwards;opacity:0}
input:focus,textarea:focus{outline:2px solid var(--f);outline-offset:2px}
button:focus-visible{outline:2px solid var(--f);outline-offset:2px}
::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--b);border-radius:3px}
.nb{height:6px;border-radius:3px;background:#E8E4DC;overflow:hidden}.nf{height:100%;border-radius:3px;transition:width .8s cubic-bezier(.22,1,.36,1)}
.typing-dots span{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--f);margin:0 2px;animation:dotPulse 1.4s infinite ease-in-out}
.typing-dots span:nth-child(2){animation-delay:.2s}.typing-dots span:nth-child(3){animation-delay:.4s}
.hover-lift:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,0.06)!important}
`;

// ─── LEFT NAV ───
function LeftNav({ active, setActive, collapsed, setCollapsed }) {
  const navItems = [
    { key: "today", icon: I.home, label: "Today" },
    { key: "plan", icon: I.calendar, label: "Plan" },
    { key: "recipes", icon: I.recipe, label: "Recipes" },
    { key: "insights", icon: I.insights, label: "Insights" },
    { key: "me", icon: I.user, label: "Me" },
  ];
  return (
    <aside style={{
      position: "fixed", left: 0, top: 0, bottom: 0, width: collapsed ? 64 : 220,
      background: C.card, borderRight: `1px solid ${C.border}`, zIndex: 80,
      display: "flex", flexDirection: "column", transition: "width 0.3s cubic-bezier(.22,1,.36,1)",
      overflow: "hidden",
    }}>
      {/* Logo area */}
      <div style={{
        padding: collapsed ? "20px 12px" : "20px 20px", display: "flex", alignItems: "center",
        gap: 10, borderBottom: `1px solid ${C.borderLight}`, minHeight: 64, justifyContent: collapsed ? "center" : "flex-start",
      }}>
        <button onClick={() => setCollapsed(!collapsed)} style={{
          background: "none", border: "none", cursor: "pointer", color: C.textMuted,
          display: "flex", alignItems: "center", padding: 4, borderRadius: 6,
        }}>
          {I.menu}
        </button>
        {!collapsed && <span className="hf" style={{ fontSize: 20, color: C.forest, fontWeight: 700, whiteSpace: "nowrap" }}>MenuScrript</span>}
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(n => {
          const isActive = active === n.key;
          return (
            <button key={n.key} onClick={() => setActive(n.key)} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: collapsed ? "12px 0" : "11px 14px",
              justifyContent: collapsed ? "center" : "flex-start",
              borderRadius: 10, border: "none", cursor: "pointer",
              background: isActive ? C.greenLight : "transparent",
              color: isActive ? C.forest : C.textMuted,
              fontSize: 14, fontWeight: isActive ? 700 : 500,
              transition: "all 0.2s", minHeight: 44, width: "100%",
            }}>
              <span style={{ flexShrink: 0, display: "flex" }}>{n.icon}</span>
              {!collapsed && <span style={{ whiteSpace: "nowrap" }}>{n.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom: Scrripty teaser */}
      {!collapsed && (
        <div style={{
          padding: "16px", margin: "0 12px 16px", borderRadius: 14,
          background: C.forestGhost, border: `1px solid rgba(82,119,6,0.1)`,
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.forest, marginBottom: 4 }}>🌿 Scrripty Tip</div>
          <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>Try clicking a photo of your meal to auto-log portions!</div>
        </div>
      )}
    </aside>
  );
}

// ─── SCRRIPTY FAB ───
function ScrriptyFAB({ onClick }) {
  return (
    <button onClick={onClick} style={{
      position: "fixed", bottom: 24, left: 24, zIndex: 200,
      width: 56, height: 56, borderRadius: "50%", border: "none",
      background: C.forest, color: "white", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 6px 24px rgba(82,119,6,0.3), 0 2px 8px rgba(0,0,0,0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.08)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
    title="Talk to Scrripty"
    >
      {I.chat}
    </button>
  );
}

// ─── SCRRIPTY CHAT PANEL ───
function ScrriptyChat({ open, onClose }) {
  const [msgs, setMsgs] = useState([
    { from: "ai", text: "Hey! It's Scrripty 🌿 What can I help you with? You can tell me things like \"I had a samosa for snack\" or \"I want to eat more iron-rich food\" and I'll update your plan!" }
  ]);
  const [input, setInput] = useState("");
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [msgs]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMsgs(prev => [...prev, { from: "user", text: input }]);
    const userMsg = input;
    setInput("");
    setTimeout(() => {
      let reply = "Got it! I'll keep that in mind for your upcoming meals. 💚";
      if (userMsg.toLowerCase().includes("budget")) reply = "No problem! I'll adjust your meal plan to fit a tighter budget this week. You'll see more dal, seasonal veggies, and smart batch-cooking options.";
      else if (userMsg.toLowerCase().includes("iron") || userMsg.toLowerCase().includes("anemia")) reply = "Good thinking! I'll prioritise iron-rich meals like palak paneer, rajma, and ragi roti. Pairing them with vitamin C helps absorption!";
      else if (userMsg.toLowerCase().includes("skip") || userMsg.toLowerCase().includes("ate out")) reply = "No worries at all! I've adjusted your remaining meals for today to balance things out. No guilt here!";
      else if (userMsg.toLowerCase().includes("samosa") || userMsg.toLowerCase().includes("snack")) reply = "Logged! I've estimated that at around 260 cal. I'll lighten up dinner slightly to keep your day balanced. 🙂";
      setMsgs(prev => [...prev, { from: "ai", text: reply }]);
    }, 800);
  };

  if (!open) return null;
  return (
    <div className="af" style={{
      position: "fixed", bottom: 90, left: 24, zIndex: 210,
      width: 380, maxHeight: 520, background: C.card,
      borderRadius: 20, border: `1px solid ${C.border}`,
      boxShadow: "0 16px 48px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)",
      display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{
        padding: "14px 18px", borderBottom: `1px solid ${C.borderLight}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: C.greenLight,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%", background: C.forest,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>🌿</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>Scrripty</div>
            <div style={{ fontSize: 11, color: C.textMuted }}>Your nutrition companion</div>
          </div>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted, padding: 4 }}>{I.close}</button>
      </div>

      {/* Messages */}
      <div ref={chatRef} style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
            <div style={{
              padding: "10px 14px", fontSize: 14, lineHeight: 1.5,
              borderRadius: m.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.from === "user" ? C.forest : C.bgWarm,
              color: m.from === "user" ? "white" : C.text,
              border: m.from === "user" ? "none" : `1px solid ${C.border}`,
            }}>{m.text}</div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "12px 14px", borderTop: `1px solid ${C.borderLight}`, display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Tell Scrripty anything..."
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 12,
            border: `1px solid ${C.border}`, fontSize: 14, background: C.bg,
            fontFamily: "'Nunito Sans', sans-serif",
          }}
        />
        <button onClick={handleSend} style={{
          width: 42, height: 42, borderRadius: 12, border: "none",
          background: C.forest, color: "white", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>{I.send}</button>
      </div>
    </div>
  );
}

// ─── ONBOARDING DIALOG ───
function OnboardingDialog({ open, onComplete }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [selectedOpts, setSelectedOpts] = useState([]);
  const [showOpts, setShowOpts] = useState(false);
  const [bioHeight, setBioHeight] = useState("");
  const [bioWeight, setBioWeight] = useState("");
  const chatRef = useRef(null);
  const step = onboardingSteps[stepIdx];

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, typing, showOpts]);

  useEffect(() => {
    if (!step || !open) return;
    const run = async () => {
      setShowOpts(false);
      for (const msg of step.messages) {
        if (msg.delay) await new Promise(r => setTimeout(r, msg.delay));
        setTyping(true);
        await new Promise(r => setTimeout(r, 500 + Math.random() * 400));
        setTyping(false);
        setMessages(prev => [...prev, { from: "ai", text: msg.text }]);
        await new Promise(r => setTimeout(r, 150));
      }
      if (!step.final) {
        await new Promise(r => setTimeout(r, 250));
        setShowOpts(true);
      }
      if (step.final) setTimeout(() => onComplete(), 2800);
    };
    run();
  }, [stepIdx, open]);

  const advance = (userText) => {
    setMessages(prev => [...prev, { from: "user", text: userText }]);
    setShowOpts(false);
    setSelectedOpts([]);
    setTimeout(() => setStepIdx(p => p + 1), 350);
  };

  const handleOpt = (opt) => {
    if (step.multi) {
      setSelectedOpts(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]);
    } else {
      advance(opt);
    }
  };

  if (!open) return null;

  return (
    <div className="af" style={{
      position: "fixed", inset: 0, zIndex: 300, background: C.overlay,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
    }}>
      <div className="as" style={{
        width: "100%", maxWidth: 520, maxHeight: "85vh",
        background: C.card, borderRadius: 24, overflow: "hidden",
        display: "flex", flexDirection: "column",
        boxShadow: "0 24px 80px rgba(0,0,0,0.15)",
      }}>
        {/* Header */}
        <div style={{
          padding: "16px 20px", borderBottom: `1px solid ${C.borderLight}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", background: C.greenLight,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px solid ${C.forest}`, fontSize: 18,
            }}>🌿</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>Chat with Scrripty</div>
              <div style={{ fontSize: 11, color: C.textLight }}>Step {Math.min(stepIdx + 1, onboardingSteps.length - 1)} of {onboardingSteps.length - 1}</div>
            </div>
          </div>
          <div style={{ width: 120, height: 4, background: C.borderLight, borderRadius: 2 }}>
            <div style={{ height: "100%", background: C.forest, borderRadius: 2, width: `${(stepIdx / (onboardingSteps.length - 1)) * 100}%`, transition: "width 0.4s ease" }} />
          </div>
        </div>

        {/* Chat */}
        <div ref={chatRef} style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} className="au" style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
              <div style={{
                padding: "10px 15px", fontSize: 14, lineHeight: 1.55,
                borderRadius: m.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: m.from === "user" ? C.forest : C.bgWarm,
                color: m.from === "user" ? "white" : C.text,
                border: m.from === "user" ? "none" : `1px solid ${C.borderLight}`,
              }}>{m.text}</div>
            </div>
          ))}
          {typing && (
            <div className="af" style={{ alignSelf: "flex-start" }}>
              <div style={{ padding: "10px 18px", borderRadius: "16px 16px 16px 4px", background: C.bgWarm, border: `1px solid ${C.borderLight}` }}>
                <div className="typing-dots"><span /><span /><span /></div>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        {showOpts && step && (
          <div className="au" style={{ padding: "14px 20px", borderTop: `1px solid ${C.borderLight}`, background: C.bg }}>
            {step.input ? (
              <div style={{ display: "flex", gap: 8 }}>
                <input value={inputVal} onChange={e => setInputVal(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && inputVal.trim() && advance(inputVal.trim())}
                  placeholder={step.placeholder} autoFocus
                  style={{ flex: 1, padding: "11px 14px", borderRadius: 12, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, fontFamily: "'Nunito Sans', sans-serif" }}
                />
                <button onClick={() => inputVal.trim() && advance(inputVal.trim())} style={{
                  width: 44, height: 44, borderRadius: 12, border: "none", background: C.forest, color: "white", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{I.send}</button>
              </div>
            ) : step.biometrics ? (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 4, display: "block" }}>Height (cm)</label>
                    <input value={bioHeight} onChange={e => setBioHeight(e.target.value)} placeholder="e.g. 165"
                      style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, fontFamily: "'Nunito Sans', sans-serif" }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: C.textMuted, marginBottom: 4, display: "block" }}>Weight (kg)</label>
                    <input value={bioWeight} onChange={e => setBioWeight(e.target.value)} placeholder="e.g. 62"
                      style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, fontFamily: "'Nunito Sans', sans-serif" }}
                    />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => advance(`Height: ${bioHeight || "—"} cm, Weight: ${bioWeight || "—"} kg`)} style={{
                    flex: 1, padding: "11px", borderRadius: 12, border: "none", background: C.forest, color: "white",
                    fontSize: 14, fontWeight: 700, cursor: "pointer", minHeight: 44,
                  }}>Share</button>
                  <button onClick={() => advance("I'd rather skip this")} style={{
                    flex: 1, padding: "11px", borderRadius: 12, border: `1.5px solid ${C.border}`, background: "transparent",
                    color: C.textMuted, fontSize: 14, fontWeight: 600, cursor: "pointer", minHeight: 44,
                  }}>Skip for now</button>
                </div>
              </div>
            ) : (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {step.options?.map((opt, i) => {
                    const sel = selectedOpts.includes(opt);
                    const isOther = opt === "Other";
                    return (
                      <button key={i} onClick={() => handleOpt(opt)} style={{
                        padding: "9px 16px", borderRadius: 18,
                        border: `1.5px solid ${sel ? C.forest : isOther ? C.amber : C.border}`,
                        background: sel ? C.greenLight : "transparent",
                        color: sel ? C.forest : isOther ? C.amber : C.text,
                        fontSize: 13, fontWeight: 600, cursor: "pointer",
                        transition: "all 0.2s", minHeight: 40,
                        fontStyle: isOther ? "italic" : "normal",
                      }}>{opt}</button>
                    );
                  })}
                </div>
                {step.multi && selectedOpts.length > 0 && (
                  <button onClick={() => advance(selectedOpts.join(", "))} style={{
                    marginTop: 10, width: "100%", padding: "11px", borderRadius: 12,
                    border: "none", background: C.forest, color: "white",
                    fontSize: 14, fontWeight: 700, cursor: "pointer", minHeight: 44,
                  }}>Continue →</button>
                )}
              </>
            )}
          </div>
        )}

        {/* Final loading */}
        {step?.final && (
          <div className="af" style={{ padding: "24px", textAlign: "center", borderTop: `1px solid ${C.borderLight}` }}>
            <div style={{ width: 40, height: 40, margin: "0 auto 10px", border: `3px solid ${C.borderLight}`, borderTopColor: C.forest, borderRadius: "50%", animation: "spin .7s linear infinite" }} />
            <p style={{ fontSize: 13, color: C.textMuted }}>Scrripty is building your plan...</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SNAP MEAL DIALOG ───
function SnapMealDialog({ open, onClose }) {
  const [stage, setStage] = useState("capture"); // capture, analyzing, result
  const fileRef = useRef(null);

  const handleUpload = () => {
    setStage("analyzing");
    setTimeout(() => setStage("result"), 2200);
  };

  if (!open) return null;
  return (
    <div className="af" style={{ position: "fixed", inset: 0, zIndex: 300, background: C.overlay, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div className="as" style={{
        width: "100%", maxWidth: 440, background: C.card, borderRadius: 24, overflow: "hidden",
        boxShadow: "0 24px 80px rgba(0,0,0,0.15)",
      }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.borderLight}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: C.forest }}>{I.camera}</span>
            <span style={{ fontSize: 16, fontWeight: 700 }}>Snap Your Meal</span>
          </div>
          <button onClick={() => { onClose(); setStage("capture"); }} style={{ background: "none", border: "none", cursor: "pointer", color: C.textMuted }}>{I.close}</button>
        </div>

        <div style={{ padding: 24 }}>
          {stage === "capture" && (
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "100%", height: 220, borderRadius: 16, background: C.bgWarm,
                border: `2px dashed ${C.border}`, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16,
                cursor: "pointer",
              }} onClick={handleUpload}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.greenLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: C.forest, transform: "scale(1.4)", display: "flex" }}>{I.camera}</span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Tap to take a photo or upload</p>
                <p style={{ fontSize: 12, color: C.textLight }}>Scrripty will estimate portions & calories</p>
              </div>
              <button onClick={handleUpload} style={{
                width: "100%", padding: "13px", borderRadius: 14, border: "none",
                background: C.forest, color: "white", fontSize: 15, fontWeight: 700,
                cursor: "pointer", minHeight: 48,
              }}>📸 Take Photo</button>
            </div>
          )}

          {stage === "analyzing" && (
            <div style={{ textAlign: "center", padding: "30px 0" }}>
              <div style={{ width: 48, height: 48, margin: "0 auto 16px", border: `3px solid ${C.borderLight}`, borderTopColor: C.forest, borderRadius: "50%", animation: "spin .7s linear infinite" }} />
              <p style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 4 }}>Scrripty is analyzing your meal...</p>
              <p style={{ fontSize: 13, color: C.textMuted }}>Identifying items and estimating portions</p>
            </div>
          )}

          {stage === "result" && (
            <div>
              <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
                <PlaceholderImg w={90} h={90} label="Dal Rice" style={{ borderRadius: 14 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.forest, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Detected Meal</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>Dal with Rice & Salad</h3>
                  <div style={{ display: "flex", gap: 12, fontSize: 13, color: C.textMuted, flexWrap: "wrap" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 3 }}>{I.fire} ~485 cal</span>
                    <span>P: 16g</span>
                    <span>F: 8g</span>
                    <span>C: 72g</span>
                  </div>
                </div>
              </div>

              <div style={{ background: C.bgWarm, borderRadius: 12, padding: 14, marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.textMuted, marginBottom: 8 }}>Breakdown</div>
                {[
                  { item: "Dal (1 bowl ~200ml)", cal: 180 },
                  { item: "Brown Rice (1 cup)", cal: 215 },
                  { item: "Cucumber Salad", cal: 45 },
                  { item: "Ghee (1 tsp)", cal: 45 },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", fontSize: 13, borderBottom: i < 3 ? `1px solid ${C.borderLight}` : "none" }}>
                    <span style={{ color: C.text }}>{r.item}</span>
                    <span style={{ color: C.textMuted, fontWeight: 600 }}>{r.cal} cal</span>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: 12, color: C.textLight, marginBottom: 14, fontStyle: "italic" }}>
                💡 These are estimates based on visual analysis. You can adjust portions if needed.
              </p>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { onClose(); setStage("capture"); }} style={{
                  flex: 1, padding: "12px", borderRadius: 12, border: "none",
                  background: C.forest, color: "white", fontSize: 14, fontWeight: 700,
                  cursor: "pointer", minHeight: 46,
                }}>✓ Log This Meal</button>
                <button onClick={() => setStage("capture")} style={{
                  padding: "12px 18px", borderRadius: 12, border: `1.5px solid ${C.border}`,
                  background: "transparent", color: C.textMuted, fontSize: 14, fontWeight: 600,
                  cursor: "pointer", minHeight: 46,
                }}>Retake</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── TODAY SCREEN ───
function TodayScreen({ onSnapMeal }) {
  const [meals, setMeals] = useState(todayMeals);
  const totalCal = meals.reduce((a, m) => a + m.cal, 0);
  const doneCal = meals.filter(m => m.done).reduce((a, m) => a + m.cal, 0);
  const totalP = meals.reduce((a, m) => a + m.protein, 0);
  const doneP = meals.filter(m => m.done).reduce((a, m) => a + m.protein, 0);
  const totalFib = meals.reduce((a, m) => a + m.fiber, 0);
  const doneFib = meals.filter(m => m.done).reduce((a, m) => a + m.fiber, 0);

  return (
    <div>
      {/* Header */}
      <div className="au" style={{ marginBottom: 20 }}>
        <h1 className="hf" style={{ fontSize: 26, fontWeight: 400, marginBottom: 4 }}>Good afternoon, Priya ☀️</h1>
        <p style={{ color: C.textMuted, fontSize: 14 }}>Your lunch is next — Dal Tadka, about 30 min to prep.</p>
      </div>

      {/* Snap Meal button */}
      <button onClick={onSnapMeal} className="au hover-lift" style={{
        animationDelay: "50ms", width: "100%", padding: "14px 18px", borderRadius: 14,
        background: `linear-gradient(135deg, ${C.greenLight}, ${C.bgWarm})`,
        border: `1.5px solid rgba(82,119,6,0.2)`, cursor: "pointer",
        display: "flex", alignItems: "center", gap: 12, marginBottom: 16, transition: "all 0.2s",
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: C.forest, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>{I.camera}</div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>Snap a Meal Photo</div>
          <div style={{ fontSize: 12, color: C.textMuted }}>Scrripty auto-detects portions & calories</div>
        </div>
      </button>

      {/* Meal Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 10 }}>
        {meals.map((meal, i) => (
          <div key={meal.id} className="au hover-lift" style={{
            animationDelay: `${(i + 1) * 60}ms`,
            background: meal.current ? C.card : meal.done ? C.bgWarm : C.card,
            border: meal.current ? `2px solid ${C.forest}` : `1px solid ${C.border}`,
            borderRadius: 14, padding: 14, transition: "all 0.25s",
            opacity: meal.done ? 0.65 : 1, position: "relative",
          }}>
            {meal.current && <div style={{ position: "absolute", top: 0, right: 0, background: C.forest, color: "white", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: "0 0 0 10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>Up Next</div>}
            <div style={{ display: "flex", gap: 12 }}>
              <PlaceholderImg w={72} h={72} label={meal.name.split(" ")[0] + " " + (meal.name.split(" ")[1] || "")} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: C.forest }}>{meal.type}</span>
                  <span style={{ fontSize: 11, color: C.textLight }}>{meal.time}</span>
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 6, textDecoration: meal.done ? "line-through" : "none", textDecorationColor: C.textLight }}>{meal.name}</h3>
                <div style={{ display: "flex", gap: 12, fontSize: 12, color: C.textMuted, flexWrap: "wrap" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 3 }}>{I.fire}{meal.cal} cal</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 3 }}>{I.clock}{meal.prep}m</span>
                  <span>₹{meal.cost}</span>
                  <span style={{ color: C.forest }}>P:{meal.protein}g</span>
                </div>
              </div>
              <button onClick={() => setMeals(p => p.map(m => m.id === meal.id ? { ...m, done: !m.done } : m))} style={{
                width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
                background: meal.done ? C.forest : "transparent",
                border: meal.done ? "none" : `2px solid ${C.border}`,
                color: meal.done ? "white" : C.textLight,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", transition: "all 0.2s", marginTop: 4,
              }}>{meal.done && I.check}</button>
            </div>
            {!meal.done && (
              <div style={{ display: "flex", gap: 6, marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.borderLight}` }}>
                {[{ icon: I.swap, label: "Swap" }, { icon: I.skip, label: "Skip" }, { icon: I.edit, label: "Edit" }].map((a, j) => (
                  <button key={j} style={{
                    flex: j < 2 ? 1 : 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    padding: "7px 10px", borderRadius: 8, border: `1px solid ${C.border}`,
                    background: "transparent", color: C.textMuted, fontSize: 12, fontWeight: 600,
                    cursor: "pointer", minHeight: 36, minWidth: j === 2 ? 36 : "auto",
                  }}>{a.icon}{j < 2 && a.label}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add & Restart */}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button style={{ flex: 1, padding: "12px", borderRadius: 12, border: `2px dashed ${C.border}`, background: "transparent", color: C.textMuted, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 44 }}>{I.plus} Add meal</button>
        <button style={{ flex: 1, padding: "12px", borderRadius: 12, border: `1px solid ${C.border}`, background: C.bgWarm, color: C.textMuted, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 44 }}>{I.refresh} Restart Day</button>
      </div>

      {/* Progress Summary */}
      <div className="au" style={{ animationDelay: "350ms", background: C.greenLight, borderRadius: 14, padding: 18, marginTop: 18, border: `1px solid rgba(82,119,6,0.12)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: C.forest, textTransform: "uppercase", letterSpacing: "0.04em" }}>Today's Progress</span>
          <span style={{ fontSize: 12, color: C.textMuted }}>{meals.filter(m => m.done).length}/{meals.length} meals</span>
        </div>
        {[
          { label: "Calories", done: doneCal, total: totalCal, unit: "kcal", color: C.forest },
          { label: "Protein", done: doneP, total: totalP, unit: "g", color: C.amber },
          { label: "Fiber", done: doneFib, total: totalFib, unit: "g", color: "#7B8F3A" },
        ].map((bar, i) => (
          <div key={i} style={{ marginBottom: i < 2 ? 10 : 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
              <span style={{ fontWeight: 600 }}>{bar.label}</span>
              <span style={{ color: C.textMuted }}>{bar.done} / {bar.total} {bar.unit}</span>
            </div>
            <div style={{ height: 7, background: "rgba(82,119,6,0.12)", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ width: `${(bar.done / bar.total) * 100}%`, height: "100%", background: bar.color, borderRadius: 4, transition: "width 0.8s ease" }} />
            </div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 13, paddingTop: 10, borderTop: `1px solid rgba(82,119,6,0.12)` }}>
          <span style={{ fontWeight: 600 }}>Today's Cost</span>
          <span style={{ color: C.textMuted, fontWeight: 600 }}>₹{meals.reduce((a, m) => a + m.cost, 0)}</span>
        </div>
      </div>
    </div>
  );
}

// ─── PLAN SCREEN ───
function PlanScreen() {
  const days = Object.keys(weekPlan);
  const types = ["Breakfast", "Lunch", "Dinner"];
  return (
    <div>
      <div className="au" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 className="hf" style={{ fontSize: 24, marginBottom: 2 }}>Meal Plan</h2>
          <p style={{ fontSize: 13, color: C.textMuted }}>2 – 8 March 2026</p>
        </div>
        <div style={{ background: C.greenLight, borderRadius: 10, padding: "7px 14px", fontSize: 14, fontWeight: 700, color: C.forest, border: `1px solid rgba(82,119,6,0.12)` }}>₹1,850/week</div>
      </div>
      <div className="au" style={{ animationDelay: "60ms", display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <button style={{ padding: "8px 16px", borderRadius: 18, border: "none", background: C.forest, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, minHeight: 38 }}>{I.refresh} Regenerate</button>
        {["Vegetarian", "Under 30min", "Budget"].map(f => (
          <button key={f} style={{ padding: "8px 14px", borderRadius: 18, border: `1px solid ${C.border}`, background: "transparent", color: C.textMuted, fontSize: 13, fontWeight: 600, cursor: "pointer", minHeight: 38 }}>{f}</button>
        ))}
      </div>
      <div style={{ overflowX: "auto", paddingBottom: 8 }}>
        <div style={{ display: "grid", gridTemplateColumns: `72px repeat(${days.length}, 136px)`, gap: 0, minWidth: "fit-content" }}>
          <div />
          {days.map((d, i) => (
            <div key={d} className="asl" style={{ animationDelay: `${i * 40}ms`, textAlign: "center", padding: "8px 2px", fontWeight: 700, fontSize: 12, color: i === 0 ? C.forest : C.textMuted, borderBottom: `1px solid ${C.border}` }}>
              {d}<div style={{ fontSize: 11, fontWeight: 400, marginTop: 1 }}>{2 + i} Mar</div>
            </div>
          ))}
          {types.map((type, ri) => (
            <>
              <div key={`l-${type}`} style={{ display: "flex", alignItems: "center", fontSize: 11, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", padding: "10px 2px 10px 0", borderBottom: `1px solid ${C.borderLight}` }}>{type}</div>
              {days.map((day, ci) => {
                const m = weekPlan[day][ri];
                return (
                  <div key={`${day}-${type}`} className="as" style={{ animationDelay: `${(ri * 7 + ci) * 25 + 150}ms`, padding: 4, borderBottom: `1px solid ${C.borderLight}`, borderRight: `1px solid ${C.borderLight}` }}>
                    <div className="hover-lift" style={{
                      background: ci === 0 && ri === 0 ? C.greenLight : C.card,
                      borderRadius: 10, padding: 7, cursor: "grab",
                      border: `1px solid ${ci === 0 && ri === 0 ? "rgba(82,119,6,0.15)" : C.border}`,
                      transition: "all 0.2s",
                    }}>
                      <PlaceholderImg w={120} h={48} label={m.name} style={{ width: "100%", borderRadius: 8, marginBottom: 5 }} />
                      <div style={{ fontSize: 11, fontWeight: 600, color: C.text, lineHeight: 1.2, marginBottom: 3 }}>{m.name}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 10, color: C.textLight }}>{m.cal} cal</span>
                        <div style={{ display: "flex", gap: 3 }}>
                          {m.shared && <span title="Shared ingredients" style={{ color: C.amber }}>{I.link}</span>}
                          {m.batch && <span title="Batch cook" style={{ color: C.forest }}>{I.batch}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RECIPES SCREEN ───
function RecipesScreen() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const tags = ["All", "Breakfast", "Lunch", "Dinner", "Snack", "Quick", "High Protein", "Iron Rich"];
  const filtered = recipes.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchTag = activeTag === "All" || r.tags.some(t => t.toLowerCase().includes(activeTag.toLowerCase()));
    return matchSearch && matchTag;
  });
  return (
    <div>
      <h2 className="hf au" style={{ fontSize: 24, marginBottom: 14 }}>Recipes</h2>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search recipes..."
        style={{ width: "100%", padding: "11px 16px", borderRadius: 12, border: `1.5px solid ${C.border}`, fontSize: 14, background: C.card, marginBottom: 12, fontFamily: "'Nunito Sans', sans-serif" }}
      />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {tags.map(t => (
          <button key={t} onClick={() => setActiveTag(t)} style={{
            padding: "6px 14px", borderRadius: 16, fontSize: 12, fontWeight: 600, cursor: "pointer",
            border: `1px solid ${activeTag === t ? C.forest : C.border}`,
            background: activeTag === t ? C.greenLight : "transparent",
            color: activeTag === t ? C.forest : C.textMuted, transition: "all 0.2s", minHeight: 34,
          }}>{t}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
        {filtered.map((r, i) => (
          <div key={i} className="au hover-lift" style={{
            animationDelay: `${i * 50}ms`,
            background: C.card, borderRadius: 14, border: `1px solid ${C.border}`,
            overflow: "hidden", cursor: "pointer", transition: "all 0.2s",
          }}>
            <PlaceholderImg w={999} h={120} label={r.name} style={{ width: "100%", borderRadius: 0 }} />
            <div style={{ padding: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{r.name}</h3>
              <div style={{ display: "flex", gap: 10, fontSize: 12, color: C.textMuted, marginBottom: 8 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}>{I.clock}{r.time} min</span>
                <span>{r.servings} servings</span>
                <span style={{ color: r.difficulty === "Easy" ? C.forest : C.amber }}>{r.difficulty}</span>
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {r.tags.map((t, j) => (
                  <span key={j} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 8, background: C.bgWarm, color: C.textMuted, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── INSIGHTS SCREEN ───
function InsightsScreen({ onSnapMeal }) {
  const [expanded, setExpanded] = useState(false);
  const calData = [
    { day: "Mon", val: 1780 }, { day: "Tue", val: 1920 }, { day: "Wed", val: 1650 },
    { day: "Thu", val: 1890 }, { day: "Fri", val: 2010 }, { day: "Sat", val: 1700 }, { day: "Sun", val: 1850 },
  ];
  const maxCal = Math.max(...calData.map(d => d.val));

  return (
    <div>
      <h2 className="hf au" style={{ fontSize: 24, marginBottom: 16 }}>Insights</h2>

      {/* Weekly Summary */}
      <div className="au" style={{ animationDelay: "60ms", background: C.card, borderRadius: 18, padding: 22, border: `1px solid ${C.border}`, marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.forest, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 14 }}>This Week</div>
        <div style={{ height: 110, marginBottom: 16 }}>
          <svg viewBox="0 0 280 100" style={{ width: "100%", height: "100%" }}>
            {[0, 25, 50, 75, 100].map(y => <line key={y} x1="0" y1={y} x2="280" y2={y} stroke={C.borderLight} strokeWidth="0.5" />)}
            <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.forest} /><stop offset="100%" stopColor={C.forest} stopOpacity="0" /></linearGradient></defs>
            <path d={`M 10,100 ${calData.map((d, i) => `L ${i * 46 + 10},${100 - (d.val / maxCal) * 82}`).join(" ")} L ${6 * 46 + 10},100 Z`} fill="url(#fg)" opacity="0.15" />
            <path d={calData.map((d, i) => `${i === 0 ? "M" : "L"} ${i * 46 + 10},${100 - (d.val / maxCal) * 82}`).join(" ")} fill="none" stroke={C.forest} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            {calData.map((d, i) => <circle key={i} cx={i * 46 + 10} cy={100 - (d.val / maxCal) * 82} r="3.5" fill={C.card} stroke={C.forest} strokeWidth="2" />)}
          </svg>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          {calData.map(d => <span key={d.day} style={{ fontSize: 11, color: C.textLight }}>{d.day}</span>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
          {[
            { label: "Avg Calories", value: "1,829", sub: "kcal/day" },
            { label: "Avg Protein", value: "62", sub: "g/day" },
            { label: "Avg Fiber", value: "24", sub: "g/day" },
            { label: "Weekly Cost", value: "₹1,850", sub: "total" },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bgWarm, borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
              <div className="hf" style={{ fontSize: 18, fontWeight: 700, color: C.text }}>{s.value}</div>
              <div style={{ fontSize: 10, color: C.textLight, marginTop: 1 }}>{s.sub}</div>
              <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wellness indicators */}
      <div className="au" style={{ animationDelay: "120ms", background: C.card, borderRadius: 18, padding: 22, border: `1px solid ${C.border}`, marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.forest, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 14 }}>Wellness Indicators</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            { icon: I.water, label: "Hydration", value: "6/8 glasses", color: "#4A90D9", bg: "#EBF3FB" },
            { icon: I.moon, label: "Sleep Quality", value: "Good (7.2h avg)", color: "#7B6DAE", bg: "#F3F0FA" },
            { icon: I.heart, label: "Energy Level", value: "Above average", color: C.forest, bg: C.greenLight },
          ].map((w, i) => (
            <div key={i} style={{ background: w.bg, borderRadius: 12, padding: 14, textAlign: "center" }}>
              <div style={{ color: w.color, display: "flex", justifyContent: "center", marginBottom: 6 }}>{w.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 2 }}>{w.label}</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>{w.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Snap a meal CTA */}
      <button onClick={onSnapMeal} className="au hover-lift" style={{
        animationDelay: "150ms", width: "100%", padding: "16px", borderRadius: 14,
        background: C.greenLight, border: `1.5px solid rgba(82,119,6,0.15)`,
        cursor: "pointer", display: "flex", alignItems: "center", gap: 12, marginBottom: 14,
        transition: "all 0.2s",
      }}>
        <span style={{ color: C.forest, display: "flex" }}>{I.camera}</span>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>Snap a Meal for Accurate Tracking</div>
          <div style={{ fontSize: 12, color: C.textMuted }}>Photo analysis estimates portions better than manual logging</div>
        </div>
      </button>

      {/* Micronutrients */}
      <div className="au" style={{ animationDelay: "180ms" }}>
        <button onClick={() => setExpanded(!expanded)} style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 18px", background: C.card, borderRadius: expanded ? "14px 14px 0 0" : 14,
          border: `1px solid ${C.border}`, borderBottom: expanded ? "none" : `1px solid ${C.border}`,
          cursor: "pointer", fontSize: 14, fontWeight: 700, color: C.text,
        }}>
          <span>Micronutrient Tracker (84+ nutrients)</span>
          <span style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s", display: "flex" }}>{I.chevDown}</span>
        </button>
        {expanded && (
          <div style={{ background: C.card, borderRadius: "0 0 14px 14px", border: `1px solid ${C.border}`, borderTop: "none", padding: "4px 18px 18px" }}>
            <p style={{ fontSize: 12, color: C.textMuted, marginBottom: 14 }}>Based on your meals this week. Tap (?) for details on any nutrient.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {nutrients.map((n, i) => (
                <div key={i} className="af" style={{ animationDelay: `${i * 30}ms` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{n.name}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                      <span style={{ fontSize: 11, color: C.textMuted }}>{n.val}%</span>
                      <span style={{ cursor: "help", color: C.textLight, display: "flex" }}>{I.info}</span>
                    </div>
                  </div>
                  <div className="nb"><div className="nf" style={{ width: `${n.val}%`, background: n.status === "green" ? C.forest : n.status === "amber" ? C.amber : C.red }} /></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Condition card */}
      <div className="au" style={{ animationDelay: "220ms", background: C.amberLight, borderRadius: 14, padding: 18, marginTop: 14, border: `1px solid rgba(196,146,10,0.15)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
          <span style={{ color: C.amber }}>{I.info}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.amber }}>Iron & Vitamin D Focus</span>
        </div>
        <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.55 }}>Your iron and vitamin D levels have been consistently below target. This week's plan includes more lentils, leafy greens, and fortified options.</p>
      </div>
    </div>
  );
}

// ─── ME SCREEN ───
function MeScreen() {
  const milestones = [
    { label: "7 Days Planned", done: true, icon: "🌱" },
    { label: "30 Day Streak", done: true, icon: "🌿" },
    { label: "100 Meals", done: true, icon: "🍃" },
    { label: "Iron Target", done: false, icon: "💪" },
    { label: "3 Months", done: false, icon: "🌳" },
  ];
  return (
    <div>
      <div className="au" style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20, background: C.card, borderRadius: 18, padding: 18, border: `1px solid ${C.border}` }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg, ${C.greenLight}, ${C.bgWarm})`, display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${C.forest}`, fontSize: 26 }}>🌻</div>
        <div>
          <h2 className="hf" style={{ fontSize: 20, marginBottom: 2 }}>Priya Sharma</h2>
          <p style={{ fontSize: 13, color: C.textMuted }}>Vegetarian • Family of 3 • ₹2,500/week</p>
        </div>
      </div>

      {/* Check-in */}
      <div className="au" style={{ animationDelay: "60ms", background: C.greenLight, borderRadius: 18, padding: 18, marginBottom: 14, border: `1px solid rgba(82,119,6,0.12)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
          <span style={{ color: C.forest }}>{I.heart}</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>Weekly Check-in</span>
        </div>
        {[
          { q: "How's your energy been?", opts: ["Low", "Okay", "Good", "Great"] },
          { q: "Did the meals fit your schedule?", opts: ["Not really", "Mostly", "Perfectly"] },
          { q: "How was the variety?", opts: ["Repetitive", "Good mix", "Loved it"] },
        ].map((item, i) => (
          <div key={i} style={{ marginBottom: i < 2 ? 14 : 0 }}>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{item.q}</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {item.opts.map((opt, j) => (
                <button key={j} style={{
                  padding: "7px 14px", borderRadius: 18, border: `1px solid ${C.border}`,
                  background: j === item.opts.length - 1 ? C.forest : "transparent",
                  color: j === item.opts.length - 1 ? "white" : C.textMuted,
                  fontSize: 12, fontWeight: 600, cursor: "pointer", minHeight: 36, transition: "all 0.2s",
                }}>{opt}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="au" style={{ animationDelay: "120ms", background: C.card, borderRadius: 18, padding: 18, marginBottom: 14, border: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 14 }}>
          <span style={{ color: C.forest }}>{I.trophy}</span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Milestones</span>
        </div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
          {milestones.map((m, i) => (
            <div key={i} style={{ minWidth: 92, textAlign: "center", padding: 10, borderRadius: 12, background: m.done ? C.greenLight : C.bgWarm, border: `1px solid ${m.done ? "rgba(82,119,6,0.15)" : C.border}`, opacity: m.done ? 1 : 0.5 }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{m.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: m.done ? C.forest : C.textLight, lineHeight: 1.2 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="au" style={{ animationDelay: "180ms" }}>
        {["Household Settings", "Food Preferences", "Health Goals", "Connected Apps", "Kitchen Equipment", "Notifications"].map((item, i, arr) => (
          <button key={i} style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 18px", background: C.card,
            borderRadius: i === 0 ? "14px 14px 0 0" : i === arr.length - 1 ? "0 0 14px 14px" : 0,
            border: `1px solid ${C.border}`, borderTop: i > 0 ? "none" : undefined,
            cursor: "pointer", fontSize: 14, color: C.text, fontWeight: 500, minHeight: 48,
          }}>{item}<span style={{ color: C.textLight, transform: "rotate(-90deg)", display: "flex" }}>{I.chevDown}</span></button>
        ))}
      </div>
    </div>
  );
}

// ─── LANDING PAGE ───
function LandingPage({ onGetStarted }) {
  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px" }}>
        <span className="hf" style={{ fontSize: 24, color: C.forest, fontWeight: 700 }}>MenuScrript</span>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a href="#features" style={{ fontSize: 14, color: C.textMuted, textDecoration: "none", fontWeight: 600 }}>Features</a>
          <a href="#how" style={{ fontSize: 14, color: C.textMuted, textDecoration: "none", fontWeight: 600 }}>How it works</a>
          <button onClick={onGetStarted} style={{ padding: "10px 22px", borderRadius: 10, border: "none", background: C.forest, color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", minHeight: 42 }}>Get Started</button>
        </div>
      </nav>

      <div className="au" style={{ padding: "64px 48px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.greenLight, borderRadius: 18, padding: "5px 14px", marginBottom: 18, border: `1px solid rgba(82,119,6,0.12)` }}>
            <span style={{ color: C.forest }}>{I.leaf}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.forest }}>AI-Powered Nutrition</span>
          </div>
          <h1 className="hf" style={{ fontSize: 56, lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            Eat well without<br /><span style={{ color: C.forest }}>thinking twice.</span>
          </h1>
          <p style={{ fontSize: 17, color: C.textMuted, lineHeight: 1.6, marginBottom: 28, maxWidth: 540 }}>
            MenuScrript learns your biology, budget, culture, and kitchen to create meal plans that fit your life — not the other way around.
          </p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={onGetStarted} style={{
              padding: "14px 30px", borderRadius: 12, border: "none", background: C.forest, color: "white",
              fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
              minHeight: 50, boxShadow: "0 4px 16px rgba(82,119,6,0.25)",
            }}>Start Your Plan {I.arrow}</button>
            <span style={{ fontSize: 13, color: C.textLight }}>Free • 3 min setup</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: 320, background: C.card, borderRadius: 28, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 20px 64px rgba(0,0,0,0.07)", transform: "rotate(2deg)" }}>
            <div style={{ padding: "18px 14px", background: C.bg }}>
              <div style={{ fontSize: 11, color: C.textLight, marginBottom: 4 }}>Today • 1:00 PM</div>
              <h3 className="hf" style={{ fontSize: 16, marginBottom: 10 }}>Good afternoon, Priya ☀️</h3>
              {[{ n: "Masala Oats", cal: 285, done: true }, { n: "Dal Tadka Rice", cal: 520, current: true }, { n: "Paneer Tikka Roti", cal: 580 }].map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: m.current ? C.greenLight : C.card, borderRadius: 10, marginBottom: 6, border: m.current ? `1.5px solid ${C.forest}` : `1px solid ${C.border}`, opacity: m.done ? 0.6 : 1 }}>
                  <PlaceholderImg w={36} h={36} label={m.n} style={{ borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, textDecoration: m.done ? "line-through" : "none" }}>{m.n}</div>
                    <div style={{ fontSize: 10, color: C.textLight }}>{m.cal} cal</div>
                  </div>
                  {m.current && <span style={{ fontSize: 8, background: C.forest, color: "white", padding: "2px 6px", borderRadius: 5, fontWeight: 700 }}>NEXT</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div id="features" style={{ padding: "56px 48px" }}>
        <h2 className="hf" style={{ fontSize: 32, textAlign: "center", marginBottom: 6 }}>Built around <span style={{ color: C.forest }}>your life</span></h2>
        <p style={{ textAlign: "center", color: C.textMuted, marginBottom: 40, fontSize: 15 }}>Not a diet app. A thoughtful companion for meals you'll enjoy.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {[
            { i: "🧬", t: "Adapts to Biology", d: "Tracks 84+ micronutrients. Adjusts for health conditions and deficiencies." },
            { i: "📸", t: "Snap & Track", d: "Click a photo of any meal — AI estimates portions, calories, and macros instantly." },
            { i: "💰", t: "Fits Your Budget", d: "Weekly cost estimates in ₹. Smart ingredient sharing reduces waste." },
            { i: "🌍", t: "Respects Culture", d: "Jain, Halal, regional cuisines — your traditions are celebrated." },
            { i: "📅", t: "Plans Your Week", d: "Drag-and-drop weekly view with batch-cook and shared ingredient flags." },
            { i: "🤝", t: "Gentle Coaching", d: "Weekly check-ins, milestones — never shame, never pressure." },
          ].map((f, i) => (
            <div key={i} className="au" style={{ animationDelay: `${i * 60}ms`, background: C.card, borderRadius: 18, padding: 24, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.i}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{f.t}</h3>
              <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.55 }}>{f.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="how" style={{ background: C.bgWarm, padding: "56px 48px" }}>
        <div>
          <h2 className="hf" style={{ fontSize: 32, textAlign: "center", marginBottom: 40 }}>Three minutes to <span style={{ color: C.forest }}>better meals</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
            {[
              { s: "01", t: "Chat with Scrripty", d: "Our AI asks friendly questions about your life, goals, and preferences." },
              { s: "02", t: "Get your plan", d: "Receive a personalised weekly meal plan with recipes and grocery list." },
              { s: "03", t: "Live your life", d: "Swap, skip, snap meals. MenuScrript adapts to your reality." },
            ].map((s, i) => (
              <div key={i} className="au" style={{ animationDelay: `${i * 100}ms`, textAlign: "center" }}>
                <div className="hf" style={{ fontSize: 48, color: C.forest, opacity: 0.18, marginBottom: 6 }}>{s.s}</div>
                <h3 className="hf" style={{ fontSize: 20, marginBottom: 6 }}>{s.t}</h3>
                <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.55 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "56px 48px", textAlign: "center" }}>
        <div style={{ background: `linear-gradient(135deg, ${C.greenLight}, ${C.bgWarm})`, borderRadius: 24, padding: "40px 28px", border: `1px solid rgba(82,119,6,0.12)` }}>
          <h2 className="hf" style={{ fontSize: 32, marginBottom: 10 }}>Ready to eat well, effortlessly?</h2>
          <p style={{ fontSize: 15, color: C.textMuted, marginBottom: 24 }}>Join thousands who've eliminated meal decision fatigue.</p>
          <button onClick={onGetStarted} style={{ padding: "14px 36px", borderRadius: 12, border: "none", background: C.forest, color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", minHeight: 50, boxShadow: "0 4px 16px rgba(82,119,6,0.25)" }}>Get Started — It's Free</button>
        </div>
      </div>

      <footer style={{ padding: "28px 48px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="hf" style={{ fontSize: 18, color: C.forest }}>MenuScrript</span>
        <p style={{ fontSize: 12, color: C.textLight }}>© 2026 MenuScrript. Nourishing lives thoughtfully.</p>
      </footer>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [activeTab, setActiveTab] = useState("today");
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [scrriptyOpen, setScrriptyOpen] = useState(false);
  const [snapOpen, setSnapOpen] = useState(false);

  const startApp = () => {
    setShowOnboarding(true);
  };

  const onboardingDone = () => {
    setShowOnboarding(false);
    setScreen("app");
  };

  const contentMargin = screen === "app" ? (navCollapsed ? 64 : 220) : 0;

  return (
    <div style={{ fontFamily: "'Nunito Sans', sans-serif", background: C.bg, minHeight: "100vh" }}>
      <style>{css}</style>

      {screen === "landing" && (
        <>
          <LandingPage onGetStarted={startApp} />
          <OnboardingDialog open={showOnboarding} onComplete={onboardingDone} />
        </>
      )}

      {screen === "app" && (
        <>
          <LeftNav active={activeTab} setActive={setActiveTab} collapsed={navCollapsed} setCollapsed={setNavCollapsed} />

          {/* Top bar */}
          <header style={{
            position: "fixed", top: 0, right: 0, left: contentMargin,
            background: "rgba(253,251,247,0.95)", backdropFilter: "blur(10px)",
            borderBottom: `1px solid ${C.borderLight}`, zIndex: 50,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 36px", height: 56, transition: "left 0.3s cubic-bezier(.22,1,.36,1)",
          }}>
            <span className="hf" style={{ fontSize: 16, color: C.text }}>
              {activeTab === "today" ? "Today" : activeTab === "plan" ? "Meal Plan" : activeTab === "recipes" ? "Recipes" : activeTab === "insights" ? "Insights" : "Profile"}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button onClick={() => setSnapOpen(true)} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "7px 14px",
                borderRadius: 10, border: `1px solid ${C.border}`, background: C.card,
                color: C.textMuted, fontSize: 13, fontWeight: 600, cursor: "pointer", minHeight: 38,
              }}>{I.camera} Snap Meal</button>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.greenLight, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${C.forest}`, fontSize: 16, cursor: "pointer" }}>🌻</div>
            </div>
          </header>

          {/* Content */}
          <main style={{
            marginLeft: contentMargin, padding: `72px 36px 40px`,
            transition: "margin-left 0.3s cubic-bezier(.22,1,.36,1)",
          }}>
            {activeTab === "today" && <TodayScreen onSnapMeal={() => setSnapOpen(true)} />}
            {activeTab === "plan" && <PlanScreen />}
            {activeTab === "recipes" && <RecipesScreen />}
            {activeTab === "insights" && <InsightsScreen onSnapMeal={() => setSnapOpen(true)} />}
            {activeTab === "me" && <MeScreen />}
          </main>

          {/* Scrripty FAB */}
          <ScrriptyFAB onClick={() => setScrriptyOpen(!scrriptyOpen)} />
          <ScrriptyChat open={scrriptyOpen} onClose={() => setScrriptyOpen(false)} />

          {/* Snap Meal Dialog */}
          <SnapMealDialog open={snapOpen} onClose={() => setSnapOpen(false)} />
        </>
      )}
    </div>
  );
}