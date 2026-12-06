import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "veritas:seen_cards";

/** Persiste l'ensemble des cartes déjà lues. */
export function useProgress() {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setSeen(new Set(JSON.parse(raw) as string[]));
      })
      .catch(() => undefined)
      .finally(() => setLoaded(true));
  }, []);

  const markSeen = useCallback(
    (id: string) => {
      setSeen((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        AsyncStorage.setItem(KEY, JSON.stringify([...next])).catch(
          () => undefined
        );
        return next;
      });
    },
    []
  );

  return { seen, loaded, markSeen };
}
