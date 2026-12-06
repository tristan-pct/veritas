import { ScrollView, Text, View, StyleSheet, StatusBar } from "react-native";
import type { ReactNode } from "react";
import { COLORS, CATEGORY_META } from "../theme";
import type { TruthCard } from "../types";

function Section({
  icon,
  title,
  color,
  children,
}: {
  icon: string;
  title: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color }]}>
        {icon} {title}
      </Text>
      {children}
    </View>
  );
}

export function CardScreen({
  card,
  onBack,
}: {
  card: TruthCard;
  onBack: () => void;
}) {
  const meta = CATEGORY_META[card.category];
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.topBar}>
        <Text onPress={onBack} style={styles.back} accessibilityRole="button">
          ← Retour
        </Text>
        <Text style={[styles.badge, { color: meta?.color ?? COLORS.accent }]}>
          {meta?.emoji} {meta?.label} · {card.readingMinutes} min
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.myth}>{card.myth}</Text>
        <Text style={styles.hook}>{card.hook}</Text>

        <Section icon="⚙️" title="Le mécanisme réel" color={COLORS.accent}>
          {card.mechanism.map((p, i) => (
            <Text key={i} style={styles.paragraph}>
              {p}
            </Text>
          ))}
        </Section>

        <Section icon="📊" title="Les chiffres" color={COLORS.orange}>
          {card.figures.map((f, i) => (
            <View key={i} style={styles.figure}>
              <Text style={styles.figureValue}>{f.value}</Text>
              <Text style={styles.figureLabel}>{f.label}</Text>
              <Text style={styles.figureSource}>Source : {f.source}</Text>
            </View>
          ))}
        </Section>

        <Section icon="✅" title="Ce qu'on sait avec certitude" color={COLORS.green}>
          {card.established.map((p, i) => (
            <Text key={i} style={styles.bulletGreen}>
              • {p}
            </Text>
          ))}
        </Section>

        <Section icon="⚖️" title="Ce qui reste débattu" color={COLORS.orange}>
          {card.debated.map((p, i) => (
            <Text key={i} style={styles.bulletOrange}>
              • {p}
            </Text>
          ))}
        </Section>

        <View style={styles.takeaway}>
          <Text style={styles.takeawayTitle}>💡 À retenir</Text>
          <Text style={styles.takeawayText}>{card.takeaway}</Text>
        </View>

        <Text style={styles.sourcesTitle}>Sources</Text>
        {card.sources.map((s, i) => (
          <Text key={i} style={styles.source}>
            [{i + 1}] {s}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  back: { color: COLORS.accent, fontSize: 16, fontWeight: "600" },
  badge: { fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  content: { padding: 16, paddingTop: 8, gap: 10, paddingBottom: 48 },
  myth: { color: COLORS.text, fontSize: 24, fontWeight: "800", lineHeight: 30 },
  hook: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },
  section: { gap: 6, marginTop: 14 },
  sectionTitle: { fontSize: 15, fontWeight: "800", marginBottom: 2 },
  paragraph: { color: COLORS.textDim, fontSize: 15, lineHeight: 23 },
  figure: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.orange,
    gap: 3,
    marginBottom: 8,
  },
  figureValue: { color: COLORS.text, fontSize: 18, fontWeight: "800" },
  figureLabel: { color: COLORS.textDim, fontSize: 13, lineHeight: 18 },
  figureSource: { color: COLORS.textDim, fontSize: 11, fontStyle: "italic" },
  bulletGreen: { color: "#C9F2E0", fontSize: 14, lineHeight: 21 },
  bulletOrange: { color: "#FFE3C2", fontSize: 14, lineHeight: 21 },
  takeaway: {
    backgroundColor: "rgba(91,140,255,0.12)",
    borderRadius: 12,
    padding: 14,
    marginTop: 18,
    gap: 4,
  },
  takeawayTitle: { color: COLORS.text, fontSize: 15, fontWeight: "800" },
  takeawayText: { color: COLORS.text, fontSize: 15, lineHeight: 22 },
  sourcesTitle: {
    color: COLORS.textDim,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 18,
    textTransform: "uppercase",
  },
  source: { color: COLORS.textDim, fontSize: 12, lineHeight: 17 },
});
