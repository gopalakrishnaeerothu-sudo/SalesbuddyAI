export type PipelineStage =
  | "New Lead"
  | "Contacted"
  | "Qualified"
  | "Demo Scheduled"
  | "Proposal Sent"
  | "Negotiation"
  | "Won"
  | "Lost";

export const STAGES: PipelineStage[] = [
  "New Lead",
  "Contacted",
  "Qualified",
  "Demo Scheduled",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
];

export type Client = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  value: number;
  stage: PipelineStage;
  owner: string;
  priority: "High" | "Medium" | "Low";
  source: string;
  lastContact: string;
  avatarColor: string;
};

const colors = ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

export const CLIENTS: Client[] = [
  { id: "c1", name: "Aditi Sharma", company: "Northwind Retail", email: "aditi@northwind.co", phone: "+91 98765 43210", industry: "Retail", value: 24000, stage: "Qualified", owner: "Ravi K.", priority: "High", source: "Website", lastContact: "2h ago", avatarColor: colors[0] },
  { id: "c2", name: "Marcus Chen", company: "Halcyon Studios", email: "marcus@halcyon.io", phone: "+1 415 555 0142", industry: "Media", value: 58000, stage: "Proposal Sent", owner: "Priya S.", priority: "High", source: "Referral", lastContact: "Yesterday", avatarColor: colors[1] },
  { id: "c3", name: "Elena Rossi", company: "Bluewave Logistics", email: "elena@bluewave.eu", phone: "+39 06 5555 1122", industry: "Logistics", value: 96000, stage: "Negotiation", owner: "Ravi K.", priority: "High", source: "LinkedIn", lastContact: "3h ago", avatarColor: colors[2] },
  { id: "c4", name: "David Okafor", company: "Sunset Fintech", email: "david@sunsetfin.com", phone: "+234 802 555 9911", industry: "Fintech", value: 32000, stage: "Demo Scheduled", owner: "Priya S.", priority: "Medium", source: "Ads", lastContact: "1d ago", avatarColor: colors[3] },
  { id: "c5", name: "Yuki Tanaka", company: "Orbital Health", email: "yuki@orbital.jp", phone: "+81 3 5555 8811", industry: "Healthcare", value: 128000, stage: "Contacted", owner: "Ravi K.", priority: "High", source: "Event", lastContact: "5h ago", avatarColor: colors[4] },
  { id: "c6", name: "Sara Al-Mansoori", company: "Nova Realty", email: "sara@novarealty.ae", phone: "+971 4 555 3344", industry: "Real Estate", value: 41000, stage: "New Lead", owner: "Ankit M.", priority: "Medium", source: "Website", lastContact: "6h ago", avatarColor: colors[5] },
  { id: "c7", name: "Liam Walsh", company: "Ironclad Manufacturing", email: "liam@ironclad.ie", phone: "+353 1 555 7788", industry: "Manufacturing", value: 74000, stage: "Qualified", owner: "Ankit M.", priority: "Medium", source: "Referral", lastContact: "2d ago", avatarColor: colors[6] },
  { id: "c8", name: "Priya Nair", company: "Cascade EdTech", email: "priya@cascade.in", phone: "+91 90000 12345", industry: "Education", value: 18500, stage: "New Lead", owner: "Priya S.", priority: "Low", source: "Website", lastContact: "1h ago", avatarColor: colors[0] },
  { id: "c9", name: "Tom Becker", company: "Vertex Robotics", email: "tom@vertexrobo.de", phone: "+49 30 5555 2200", industry: "Robotics", value: 210000, stage: "Won", owner: "Ravi K.", priority: "High", source: "LinkedIn", lastContact: "Last week", avatarColor: colors[1] },
  { id: "c10", name: "Nadia Kaur", company: "Copperleaf Consulting", email: "nadia@copperleaf.ca", phone: "+1 416 555 9090", industry: "Consulting", value: 46000, stage: "Contacted", owner: "Ankit M.", priority: "Medium", source: "Cold Email", lastContact: "4h ago", avatarColor: colors[2] },
  { id: "c11", name: "Rafael Gomes", company: "Solaris Energy", email: "rafael@solaris.br", phone: "+55 11 5555 4400", industry: "Energy", value: 88000, stage: "Demo Scheduled", owner: "Priya S.", priority: "High", source: "Event", lastContact: "1d ago", avatarColor: colors[3] },
  { id: "c12", name: "Grace Miller", company: "Harbor Legal", email: "grace@harborlegal.com", phone: "+1 212 555 6060", industry: "Legal", value: 12000, stage: "Lost", owner: "Ankit M.", priority: "Low", source: "Website", lastContact: "2w ago", avatarColor: colors[4] },
];

export const KPIS = [
  { label: "Total Leads", value: "1,284", delta: "+12.4%", trend: "up" as const },
  { label: "Active Clients", value: "342", delta: "+3.1%", trend: "up" as const },
  { label: "Today's Calls", value: "27", delta: "+6", trend: "up" as const },
  { label: "Meetings Today", value: "9", delta: "2 upcoming", trend: "flat" as const },
  { label: "Revenue (MTD)", value: "$486K", delta: "+18.2%", trend: "up" as const },
  { label: "Conversion", value: "24.6%", delta: "+2.1%", trend: "up" as const },
];

export const ACTIVITIES = [
  { id: 1, who: "Ravi K.", what: "closed a deal with", target: "Vertex Robotics", value: "$210K", when: "12m ago", type: "won" as const },
  { id: 2, who: "AI Copilot", what: "flagged a hot lead:", target: "Orbital Health", value: "Buying signal", when: "34m ago", type: "ai" as const },
  { id: 3, who: "Priya S.", what: "sent proposal to", target: "Halcyon Studios", value: "$58K", when: "1h ago", type: "proposal" as const },
  { id: 4, who: "Ankit M.", what: "scheduled demo with", target: "Solaris Energy", value: "Tomorrow 3pm", when: "2h ago", type: "meeting" as const },
  { id: 5, who: "AI Copilot", what: "summarized call with", target: "Bluewave Logistics", value: "12 min recap", when: "3h ago", type: "ai" as const },
  { id: 6, who: "Ravi K.", what: "logged a call with", target: "Northwind Retail", value: "18 min", when: "4h ago", type: "call" as const },
];

export const REVENUE_MONTHS = [
  { month: "Jan", value: 210 },
  { month: "Feb", value: 245 },
  { month: "Mar", value: 198 },
  { month: "Apr", value: 302 },
  { month: "May", value: 356 },
  { month: "Jun", value: 331 },
  { month: "Jul", value: 402 },
  { month: "Aug", value: 438 },
  { month: "Sep", value: 421 },
  { month: "Oct", value: 486 },
];

export const CALL_TRANSCRIPT = [
  { speaker: "Customer" as const, text: "We've been evaluating a few CRM options. Honestly, our team is spread thin, so anything that saves rep time is huge." },
  { speaker: "You" as const, text: "Totally hear you. What's the biggest time sink today — call notes, follow-ups, or pipeline hygiene?" },
  { speaker: "Customer" as const, text: "Follow-ups, definitely. Reps forget, and deals go cold. Also our ops lead wants better forecasting." },
  { speaker: "Customer" as const, text: "One concern — pricing. We're a 40-person team, and last vendor quoted us close to $2K/month." },
];

export const SUGGESTED_REPLIES = [
  {
    tone: "Empathetic",
    text: "That's a really common pain point — our AI Copilot auto-drafts follow-ups after every call, so nothing slips through. For a 40-person team we typically land well under that $2K figure. Want me to walk you through the exact plan for your size?",
  },
  {
    tone: "Consultative",
    text: "Great context. Two things: our forecasting model uses historical stage-conversion + rep behavior, so accuracy tends to jump ~30% in the first quarter. On pricing, I can put together a 40-seat quote today — mind if I ask what's driving the budget ceiling?",
  },
  {
    tone: "Direct",
    text: "Understood. Let's line it up head-to-head: I'll send a 40-seat quote plus a side-by-side on follow-up automation and forecasting. If it's not a clear upgrade, we shouldn't waste your time.",
  },
];