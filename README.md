# Metal Price Tracker (React Native)

A React Native application built using Expo Router as part of a frontend assignment.  
The app simulates live metal price tracking with independent loading states and navigation.

---

## 🚀 Features

- Displays simulated live prices for:
  - Gold
  - Silver
  - Platinum
  - Palladium

- Independent loading state for each metal
- Error handling per tile
- Refresh All functionality
- Details screen with:
  - Current price
  - Previous open
  - Previous close
  - Timestamp
- Clean UI with structured component logic

---

## 🛠 Tech Stack

- React Native
- Expo
- Expo Router (Navigation)
- TypeScript
- Async handling using Promises (Mock API Simulation)

---

## 📂 Project Structure

```
MetalPriceApp/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── details.tsx
│   │   └── index.tsx
│   └── details.tsx
├── assets/
│   └── images/
├── components/
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   ├── hello-wave.tsx
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx
│   ├── themed-view.tsx
│   └── ui/
│       ├── collapsible.tsx
│       ├── icon-symbol.ios.tsx
│       └── icon-symbol.tsx
├── constants/
│   └── theme.ts
├── hooks/
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts
│   └── use-theme-color.ts
├── scripts/
│   └── reset-project.js
├── app.json
├── eslint.config.js
├── expo-env.d.ts
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🔄 API Handling

Currently, the application uses a simulated asynchronous API using Promises with random delay and error simulation.

The fetch logic can be easily extended to integrate a real API such as:

- goldapi.io
- Any custom backend using fetch/axios

---

## 📦 How to Run

```bash
npm install
npm start
Then scan the QR code using Expo Go or run in web/emulator.
```
