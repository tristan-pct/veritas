import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { CARDS, cardsByCategory, CATEGORIES } from "../data";
import { CardTile } from "../components/CardTile";
import { CategoryChips } from "../components/CategoryChips";
import { COLORS } from "../theme";
import type { Category, TruthCard } from "../types";
import type { useProgress } from "../hooks/useProgress";

export function HomeScreen({
  progress,
  onOpenCard,
}: {
  progress: ReturnType<typeof useProgress>;
  onOpenCard: (card: TruthCard) => void;
}) {
  const [category, setCategory] = useState<Category | "all">("all");
  const cards = useMemo(() => cardsByCategory(category), [category]);
  const counts = useMemo(() => {
    const byCat: Record<string, number> = { all: CARDS.length };
    for (const c of CATEGORIES) byCat[c] = cardsByCategory(c).length;
    return byCat;
  }, []);

  const readCount = CARDS.filter((c) => progress.seen.has(c.id)).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Veritas</Text>
      <Text style={styles.subtitle}>
        Des idées reçues décortiquées en 3 minutes, chiffres et sources à
        l'appui.
      </Text>
      <Text style={styles.progressLabel}>
        {readCount}/{CARDS.length} cartes lues
      </Text>
      <CategoryChips value={category} onChange={setCategory} counts={counts} />
      <FlatList
        data={cards}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CardTile
            card={item}
            seen={progress.seen.has(item.id)}
            onPress={() => onOpenCard(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: "900",
    paddingHorizontal: 16,
    paddingTop: 64,
  },
  subtitle: {
    color: COLORS.textDim,
    fontSize: 14,
    paddingHorizontal: 16,
    paddingTop: 4,
    lineHeight: 20,
  },
  progressLabel: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  list: { padding: 16, gap: 12 },
});
