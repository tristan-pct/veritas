import economie from "./economie.json";
import sante from "./sante.json";
import ecologie from "./ecologie.json";
import technologie from "./technologie.json";
import type { TruthCard, Category } from "../types";

export const CARDS: TruthCard[] = [
  ...(economie as TruthCard[]),
  ...(sante as TruthCard[]),
  ...(ecologie as TruthCard[]),
  ...(technologie as TruthCard[]),
];

export const CATEGORIES: Category[] = [
  "economie",
  "sante",
  "ecologie",
  "technologie",
];

export function cardsByCategory(category: Category | "all"): TruthCard[] {
  if (category === "all") return CARDS;
  return CARDS.filter((c) => c.category === category);
}

export function getCard(id: string): TruthCard | undefined {
  return CARDS.find((c) => c.id === id);
}
