# Veritas 🧠

**L'outil de micro-apprentissage par la preuve.**

Face à la désinformation sur les réseaux sociaux, beaucoup de gens veulent comprendre des sujets complexes (économie, santé, écologie, technologie) sans tomber dans le sensationnalisme ni lire des livres entiers.

Veritas propose des **« cartes de vérité » de 3 minutes**. Chaque carte part d'une idée reçue populaire, explique le mécanisme réel derrière avec des chiffres vérifiés, et montre les nuances : ce qu'on sait avec certitude vs ce qui est encore débattu.

## ✨ Fonctionnement d'une carte

Chaque carte suit la même structure pédagogique :

1. **L'idée reçue** — formulée comme on la voit circuler sur les réseaux sociaux
2. **Le mécanisme réel** — 2 à 4 paragraphes d'explication sans jargon
3. **Les chiffres** — 3 données vérifiées avec leur source (institution, année)
4. **Ce qu'on sait avec certitude** — les faits bien établis
5. **Ce qui reste débattu** — les incertitudes honnêtement assumées
6. **À retenir** — une phrase de synthèse
7. **Sources** — institutions citables (OCDE, GIEC, OMS, INSEE, etc.)

## 📱 Stack technique

- [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/) — une seule base de code pour iOS et Android
- TypeScript strict
- Contenu en JSON versionné dans `src/data/` — facile à éditer et à relire via pull requests
- Progression de lecture persistée localement (`AsyncStorage`)

Objectif : publication sur l'App Store et Google Play via [EAS Build](https://docs.expo.dev/build/introduction/).

## 🚀 Démarrer

```bash
npm install
npm start          # lance le serveur Expo (scanner le QR code avec Expo Go)
```

```bash
npm run typecheck  # vérification TypeScript
```

## 🗂 Structure du projet

```
├── App.tsx                  # Navigation racine
├── src/
│   ├── types.ts             # Type TruthCard (le contrat éditorial)
│   ├── theme.ts             # Couleurs et métadonnées des catégories
│   ├── data/                # LE CONTENU : une carte = un objet JSON
│   │   ├── economie.json
│   │   ├── sante.json
│   │   ├── ecologie.json
│   │   └── technologie.json
│   ├── components/          # CardTile, CategoryChips
│   ├── screens/             # HomeScreen, CardScreen
│   └── hooks/               # useProgress (cartes lues)
├── docs/CONTENT_GUIDE.md    # Guide pour ajouter une carte
└── content-template.json    # Modèle de carte à copier-coller
```

## ➕ Ajouter une carte

Lire [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md) et partir de [`content-template.json`](content-template.json). Toute contribution de contenu passe par une pull request : la qualité des chiffres et des sources est le cœur du projet.

## 🤝 Contribuer

Les contributions sont les bienvenues, surtout de nouvelles cartes ! Voir le guide de contenu ci-dessus. Règles d'or :

- chaque chiffre a une source nommée et datée ;
- les incertitudes sont affichées, pas masquées ;
- pas de ton polémique : nuancé, factuel, lisible.

## 📄 Licence

MIT — voir [LICENSE](LICENSE).
