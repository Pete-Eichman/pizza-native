# Roadmap

What's done, what's next, and rough order of operations.

## Done (scaffold)

- Expo Router navigation: root stack → tab navigator + auth stack
- 5 screens: Builder, My Pizzas, Profile, Sign In, Register
- Auth context w/ sign-in, sign-out, register (not wired to backend yet)
- API client with auto-attached Bearer tokens
- AsyncStorage helpers for token/user/theme persistence
- Zod validation schemas (shared with web app)
- SVG pizza preview (static — not interactive yet)
- Topping data constants (10 toppings w/ colors)
- Light/dark theme palette
- Jest + React Native Testing Library (14 tests passing)

## Next up

### 1. Auth flow
- Gate `(tabs)` routes — redirect unauthenticated users to `(auth)/sign-in`
- Hook sign-in + register screens to `AuthContext`
- Hook profile sign-out to `AuthContext.signOut()`
- Test the loop: register → lands on tabs → sign out → back to sign-in

### 2. Backend API
Pick one:
- **Add API routes to the existing Next.js app** (least friction)
- **Standalone Express server** (more resume-worthy)
- **Supabase** (fastest, handles auth + DB)

Endpoints needed:
- `POST /auth/signin`, `POST /auth/register` → return JWT + user
- `GET /pizzas` → user's saved pizzas
- `POST /pizzas` → save a pizza
- `DELETE /pizzas/:id` → delete

Set `EXPO_PUBLIC_API_URL` env var once the API exists.

### 3. Theme toggle
- Custom hook that overrides system theme when user picks manually
- Persist choice to AsyncStorage
- Wire the Profile screen's "Theme" row to cycle light/dark/system
- Make sure dark mode looks right on every screen

### 4. SVG pizza renderer
- `PizzaBase` component — draws crust, sauce, cheese (accepts `size` prop)
- `ToppingRenderer` — maps topping IDs to SVG shapes using color data
- `PizzaCanvas` — composes base + toppings, accepts `toppings: Set<string>`
- Distribute toppings across the circle (port `distributePositions` from web)
- Support half mode (different toppings left/right)

### 5. Topping selector
- Toggle buttons that track selected state
- Show count (e.g. "2/4")
- Disable when max reached
- Connect selection state to PizzaCanvas so it re-renders live

### 6. Animations (Reanimated)
- Rotation (cw/ccw) via `useAnimatedStyle` + `withRepeat`
- Wave (slice offsets)
- Flip (`scaleY` transform)
- Picker UI to choose animation type

### 7. Visual filters
- Mono (grayscale via SVG color matrix or opacity)
- Neon (swap to neon colors from topping configs)
- Negative (invert)

### 8. Save / load pizzas
- "Save Pizza" button → name modal → POST to API
- My Pizzas screen: replace placeholder data with real API calls
- Pull-to-refresh, swipe-to-delete
- Tap a card → load it back in the builder

### 9. Polish
- Haptic feedback on topping toggles + save/delete
- Custom splash screen + app icon
- Keyboard flow: `returnKeyType`, `onSubmitEditing`, dismiss on tap outside
- Loading spinners + error boundaries
- Share pizza as image (`react-native-view-shot` + `expo-sharing`)

### 10. Testing
- Component tests for PizzaCanvas, ToppingSelector, auth screens
- Integration: mock API, test auth flow end-to-end
- E2E with Maestro (optional)

### Stretch
- Google OAuth via `expo-auth-session`
- Offline caching (save pizzas locally, sync later)
- EAS Build for App Store / Play Store binaries
- CI/CD with GitHub Actions
