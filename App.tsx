import { useEffect, useState } from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { HomeScreen } from "./src/screens/HomeScreen";
import { CardScreen } from "./src/screens/CardScreen";
import { useProgress } from "./src/hooks/useProgress";
import { COLORS } from "./src/theme";
import type { TruthCard } from "./src/types";

export default function App() {
  const progress = useProgress();
  const [activeCard, setActiveCard] = useState<TruthCard | null>(null);

  useEffect(() => {
    if (activeCard) progress.markSeen(activeCard.id);
    // markSeen is stable; we only want it when the active card changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCard]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <StatusBar barStyle="light-content" />
      {activeCard ? (
        <CardScreen card={activeCard} onBack={() => setActiveCard(null)} />
      ) : (
        <HomeScreen progress={progress} onOpenCard={setActiveCard} />
      )}
    </SafeAreaView>
  );
}
