import { ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CATEGORY_META } from "../theme";
import type { Category } from "../types";

export function CategoryChips({
  value,
  onChange,
  counts,
}: {
  value: Category | "all";
  onChange: (c: Category | "all") => void;
  counts: Record<string, number>;
}) {
  const chips: { key: Category | "all"; label: string; emoji: string }[] = [
    { key: "all", label: "Tout", emoji: "🗂" },
    ...Object.entries(CATEGORY_META).map(([key, meta]) => ({
      key: key as Category,
      label: meta.label,
      emoji: meta.emoji,
    })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {chips.map((chip) => {
        const active = value === chip.key;
        return (
          <TouchableOpacity
            key={chip.key}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onChange(chip.key)}
            accessibilityRole="button"
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>
              {chip.emoji} {chip.label}
              {counts[chip.key] ? ` (${counts[chip.key]})` : ""}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 16, gap: 8, paddingVertical: 4 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#1A1F36",
    borderWidth: 1,
    borderColor: "#2A3050",
  },
  chipActive: { backgroundColor: "#5B8CFF", borderColor: "#5B8CFF" },
  chipText: { color: "#A8AECB", fontSize: 14, fontWeight: "600" },
  chipTextActive: { color: "#FFFFFF" },
});
