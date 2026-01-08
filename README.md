# 앗 😅 물렸다! 🐍 (Ah! Mulyeotta!)

## 1. Project Overview
**"앗 물렸다!"** is a stock average-down calculator (Watering Calculator). It helps users calculate how many additional shares they need to buy at the current price to lower their average cost to a desired target price.

- **Role:** Planner & Developer
- **Target Platform:** Web & App (Responsive Mobile-First Design)
- **Core Value:** turning a stressful stock loss situation into a calculable, actionable plan with a witty, trendy interface.

## 2. Design Specifications (UI/UX)
The design philosophy mimics the **iOS Notes App** aesthetic — clean, minimal, system fonts, and specific iconography.

### Visual Style
- **Background:** iOS System Gray 6 (`#f2f2f7`) for the outer background, Off-white/Paper (`#fbfbf8`) for the card.
- **Typography:**
  - Main Title: Bold, Black (Tailwind `font-black`).
  - Subtitle: Thin/Light, Gray, smaller scale.
  - Numbers: Large, Bold, Monospaced or distinctly readable.
- **Iconography:**
  - Title Icons: "😅" (Sweat) after "앗", "🐍" (Snake) after "물렸다!".
  - Loader: An animated SVG of a character (Snake/Person) pouring water from a watering can.
  - Result: Large emoji indicators (👇) and clear box grouping.

### Interactions
- **Inputs:** One distinct line per input (Label Left, Input Right).
- **Feedback:**
  - "Watering" animation during calculation (2-second delay simulation).
  - Modal popup for results to focus attention.
  - Error messages appear in a soft red pulse box.

## 3. Business Logic (Calculation)
The core algorithm calculates the required quantity to buy (`neededQty`) and the total cost (`neededMoney`) based on:
1.  **Current Average Price (`currentAvg`)**
2.  **Current Quantity (`currentQty`)**
3.  **Current Market Price (`currentPrice`)**
4.  **Target Average Price (`targetAvg`)**

**Formula:**
```typescript
neededQty = (currentQty * (currentAvg - targetAvg)) / (targetAvg - currentPrice)
```

*Constraints:*
- Target Price must be > Current Price (Mathematically impossible to reach Current Price exactly by buying at Current Price).
- Target Price must be < Current Average (Otherwise it's averaging up, not down).

## 4. Tech Stack & Environment
- **Framework:** React 19
- **Build/Runtime:** ESM (via `esm.sh` for no-build setups) or Standard Vite.
- **Styling:** Tailwind CSS (via CDN or PostCSS).
- **Language:** TypeScript.
- **Icons:** Inline SVG or Emoji.

## 5. File Structure
- `index.html`: Entry point, imports Tailwind and Google Fonts (Noto Sans KR).
- `index.tsx`: React Root.
- `App.tsx`: Main Controller, UI Layout, State Management.
- `components/`:
  - `InputRow.tsx`: Reusable input component with numeric validation.
  - `WateringLoader.tsx`: Full-screen overlay with SVG animation.
  - `ResultModal.tsx`: Displays the calculation result.
- `utils/math.ts`: Contains the `calculateWatering` logic and currency formatters.

## 6. How to Run
This project works in `Google Antigravity`, `Project IDX`, `Vercel`, or any standard React environment.
1.  Ensure `node_modules` are installed (if local).
2.  Run development server.
3.  Open in mobile view (or resize browser) to test responsiveness.