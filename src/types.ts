export type Category = "economie" | "sante" | "ecologie" | "technologie";

export interface Figure {
  /** Le chiffre, déjà mis en forme (ex: "~1 % du PIB") */
  value: string;
  /** Ce que le chiffre mesure */
  label: string;
  /** Source du chiffre (institution, année) */
  source: string;
}

export interface TruthCard {
  id: string;
  category: Category;
  /** L'idée reçue, formulée comme on la voit sur les réseaux */
  myth: string;
  /** Titre court de la carte */
  title: string;
  /** Phrase d'accroche qui pose le problème en une ligne */
  hook: string;
  /** Explication du mécanisme réel, en paragraphes courts */
  mechanism: string[];
  /** Chiffres vérifiés qui appuient l'explication */
  figures: Figure[];
  /** Ce que l'on sait avec un fort niveau de certitude */
  established: string[];
  /** Ce qui reste débattu ou incertain */
  debated: string[];
  /** Le "à retenir" en une phrase */
  takeaway: string;
  /** Sources citables (institution, rapport, année) */
  sources: string[];
  /** Temps de lecture estimé en minutes */
  readingMinutes: number;
}
