export type Track = {
  id: "junior" | "main";
  name: string;
  audience: string;
  eligibility: string;
  teamSize: string;
  ideaStage: string;
  fee: number; // INR per team
  screening: string;
  mentorship: string;
  finale: string;
  cash: string;
  ecosystemValue: string;
  verification: string;
};

export const tracks: Track[] = [
  {
    id: "junior",
    name: "Junior Track",
    audience: "School Students · Class 10–12",
    eligibility: "School students (Class 10–12, Indian citizenship)",
    teamSize: "1–2 members (founder + optional co-founder), same school",
    ideaStage: "Concept / Early Idea",
    fee: 499,
    screening: "Online Rounds + Grand Finale",
    mentorship: "Virtual Bootcamp + Personal Mentor",
    finale: "Grand Finale, 27 January 2027",
    cash: "₹1,00,000 cash",
    ecosystemValue: "up to ₹16,00,000 in ecosystem value",
    verification: "A school ID or a principal's letter is needed at the shortlisting stage.",
  },
  {
    id: "main",
    name: "Senior Track",
    audience: "UG & PG Students and Graduates · 2025 onwards",
    eligibility: "UG and PG students & graduates from 2025 onwards, enrolled in any Indian university",
    teamSize: "1–2 members (founder + optional co-founder)",
    ideaStage: "Idea, Prototype or MVP",
    fee: 699,
    screening: "Online Rounds + Online Semi-Finals + Offline Finale",
    mentorship: "Virtual Bootcamp + Personal Mentor",
    finale: "Main Stage Finale, Hyderabad Campus",
    cash: "₹4,90,000+ cash",
    ecosystemValue: "up to ₹25,00,000 in ecosystem value",
    verification: "A student ID or bonafide letter is required at shortlisting.",
  },
];

export const overviewStats = [
  { value: "50", suffix: "Lakh+", label: "Cash and Grants" },
  { value: "5000", suffix: "+", label: "Startup Ideas" },
  { value: "100", suffix: "+", label: "Pitches" },
  { value: "50", suffix: "+", label: "Jury" },
  { value: "30", suffix: "+", label: "Partners" },
  { value: "29", suffix: "", label: "State Representations" },
] as const;

export const aboutHighlights = [
  { title: "₹50,00,000+", body: "Cumulative Prize Pool & Ecosystem Value" },
  { title: "2 Dedicated Tracks", body: "Junior (School) & Senior (College/Graduates)" },
  { title: "Comprehensive Journey", body: "Virtual bootcamp, a personal mentor & the National Grand Finale" },
] as const;
