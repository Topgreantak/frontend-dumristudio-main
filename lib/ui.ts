import type { CSSProperties } from "react";

export const CAT_BG: Record<string, string> = {
  "ประกาศ": "#db2777",
  "Q&A": "#1e40af",
  "พูดคุย": "#7e22ce",
  "ซื้อขาย": "#06C755",
};

export const RANK_BG: Record<string, string> = {
  Owner: "#7e22ce",
  Moderator: "#db2777",
  "Member+": "#1d4ed8",
  Member: "#334155",
  Guest: "#64748b",
};

export const PF_TAG_BG: Record<string, string> = {
  Game: "#7e22ce",
  Web: "#1e40af",
  Bot: "#06C755",
  Design: "#db2777",
  Tool: "#2563eb",
};

export const catBadge = (cat: string): CSSProperties => ({
  font: "600 10.5px 'Prompt',sans-serif",
  color: "#fff",
  background: CAT_BG[cat] ?? "#334155",
  padding: "3px 10px",
  borderRadius: 99,
  flex: "none",
});

export const rankBadge = (r: string): CSSProperties => ({
  font: "600 9.5px 'Prompt',sans-serif",
  color: "#fff",
  background: RANK_BG[r] ?? "#334155",
  borderRadius: 99,
  padding: "2px 8px",
});

export const pfBadge = (tag: string): CSSProperties => ({
  font: "600 10.5px 'Prompt',sans-serif",
  color: "#fff",
  background: PF_TAG_BG[tag] ?? "#334155",
  padding: "3px 10px",
  borderRadius: 99,
  flex: "none",
});

export const card: CSSProperties = {
  background: "var(--card)",
  border: "1px solid var(--bd)",
  borderRadius: 14,
};

export const page: CSSProperties = {
  maxWidth: 1160,
  margin: "0 auto",
  padding: "34px 28px",
  boxSizing: "border-box",
};
