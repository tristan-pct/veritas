export const COLORS = {
  bg: "#0F1222",
  card: "#1A1F36",
  cardBorder: "#2A3050",
  text: "#F2F4FF",
  textDim: "#A8AECB",
  accent: "#5B8CFF",
  green: "#3DDC97",
  orange: "#FFB454",
  red: "#FF6B6B",
};

export const CATEGORY_META: Record<
  string,
  { label: string; emoji: string; color: string }
> = {
  economie: { label: "Économie", emoji: "💰", color: "#5B8CFF" },
  sante: { label: "Santé", emoji: "🩺", color: "#3DDC97" },
  ecologie: { label: "Écologie", emoji: "🌍", color: "#8FE388" },
  technologie: { label: "Technologie", emoji: "⚡", color: "#FFB454" },
};
