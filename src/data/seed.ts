import type { Collaborator, Deal } from "@/types";

export const collaboratorsSeed: Collaborator[] = [
  { id: "c1", name: "Sarah Chen", role: "Lead Creator", email: "sarah@example.com", initials: "SC" },
  { id: "c2", name: "Marcus Johnson", role: "Editor", email: "marcus@example.com", initials: "MJ" },
  { id: "c3", name: "Elena Rodriguez", role: "Producer", email: "elena@example.com", initials: "ER" },
  { id: "c4", name: "James Wilson", role: "Lead Creator", email: "james@example.com", initials: "JW" },
  { id: "c5", name: "Priya Patel", role: "Editor", email: "priya@example.com", initials: "PP" },
];

export const dealsSeed: Deal[] = [
  {
    id: "d1",
    name: "Microsoft Collab",
    brand: "Microsoft",
    value: 18000,
    stage: "lead",
    paymentPaid: false,
    notes: "Kickoff call scheduled for next week. Deliverables: 2 long-form videos.",
    splits: [
      { collaboratorId: "c1", percent: 60 },
      { collaboratorId: "c2", percent: 40 },
    ],
  },
  {
    id: "d2",
    name: "Google Campaign",
    brand: "Google",
    value: 28000,
    stage: "lead",
    paymentPaid: false,
    notes: "",
    splits: [{ collaboratorId: "c1", percent: 100 }],
  },
  {
    id: "d3",
    name: "Tesla Feature",
    brand: "Tesla",
    value: 30000,
    stage: "negotiation",
    paymentPaid: false,
    notes: "Awaiting contract redlines from legal.",
    splits: [
      { collaboratorId: "c1", percent: 50 },
      { collaboratorId: "c3", percent: 50 },
    ],
  },
  {
    id: "d4",
    name: "Sony Partnership",
    brand: "Sony",
    value: 22000,
    stage: "negotiation",
    paymentPaid: false,
    notes: "",
    splits: [{ collaboratorId: "c4", percent: 100 }],
  },
  {
    id: "d5",
    name: "Apple Product Review",
    brand: "Apple",
    value: 12000,
    stage: "closed",
    paymentPaid: false,
    notes: "Product shipped. Film within 10 days.",
    splits: [
      { collaboratorId: "c2", percent: 35 },
      { collaboratorId: "c4", percent: 65 },
    ],
  },
  {
    id: "d6",
    name: "Samsung Sponsorship",
    brand: "Samsung",
    value: 15000,
    stage: "closed",
    paymentPaid: false,
    notes: "",
    splits: [{ collaboratorId: "c1", percent: 100 }],
  },
  {
    id: "d7",
    name: "Nike Campaign",
    brand: "Nike",
    value: 25000,
    stage: "paid",
    paymentPaid: true,
    notes: "Invoice paid in full.",
    splits: [
      { collaboratorId: "c1", percent: 40 },
      { collaboratorId: "c5", percent: 30 },
      { collaboratorId: "c3", percent: 30 },
    ],
  },
  {
    id: "d8",
    name: "Adidas Partnership",
    brand: "Adidas",
    value: 18000,
    stage: "paid",
    paymentPaid: true,
    notes: "",
    splits: [{ collaboratorId: "c4", percent: 100 }],
  },
];

/** Static chart series aligned with mockup (last 6 months). */
export const revenueByMonth = [
  { month: "Nov", revenue: 32000 },
  { month: "Dec", revenue: 45000 },
  { month: "Jan", revenue: 38000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 61000 },
  { month: "Apr", revenue: 55000 },
];
