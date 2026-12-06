import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { COLORS, CATEGORY_META } from "../theme";
import type { TruthCard } from "../types";

export function CardTile({
  card,
  seen,
  onPress,
}: {
  card: TruthCard;
  seen: boolean;
  onPress: () => void;
}) {
  const meta = CATEGORY_META[card.category];
  return (
    <TouchableOpacity
      style={[styles.tile, seen && styles.tileSeen]}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={card.title}
    >
      <View style={styles.header}>
        <Text style={styles.emoji}>{meta?.emoji ?? "📌"}</Text>
        <Text style={[styles.badge, { color: meta?.color ?? COLORS.accent }]}>
          {meta?.label ?? card.category}
        </Text>
        {seen && <Text style={styles.seenMark}>✓ Lu</Text>}
      </View>
      <Text style={styles.myth}>{card.myth}</Text>
      <Text style={styles.hook} numberOfLines={2}>
        {card.hook}
      </Text>
      <Text style={styles.meta}>
        {card.readingMinutes} min · {card.figures.length} chiffres ·{" "}
        {card.sources.length} sources
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 8,
  },
  tileSeen: { opacity: 0.75 },
  header: { flexDirection: "row", alignItems: "center", gap: 8 },
  emoji: { fontSize: 16 },
  badge: { fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  seenMark: { marginLeft: "auto", color: COLORS.green, fontSize: 12 },
  myth: { color: COLORS.text, fontSize: 17, fontWeight: "700", lineHeight: 22 },
  hook: { color: COLORS.textDim, fontSize: 14, lineHeight: 20 },
  meta: { color: COLORS.textDim, fontSize: 12 },
});
