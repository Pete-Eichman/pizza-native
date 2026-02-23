# PizzaPostr Native

Mobile version of PizzaPostr — a pizza builder where you customize toppings, animations, and visual filters. Built as a React Native rewrite of the [Next.js web app](../pizza-fullstack).

## Stack

- Expo SDK 54, React Native 0.81, React 19, TypeScript
- Expo Router v6 (file-based navigation)
- react-native-svg for pizza rendering
- Zod for validation (shared schemas with the web app)
- AsyncStorage for local persistence
- NativeWind v4

## Getting Started

```bash
npm install
npx expo start
```

Platform shortcuts: `npx expo start --web`, `--android`, `--ios`

## Tests

```bash
npm test
npm run test:coverage
```

## What's Next

See [ROADMAP.md](./ROADMAP.md) for the build plan.
