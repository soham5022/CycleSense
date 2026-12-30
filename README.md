# 🌸 CycleSense

> **“Your body doesn't run on a calendar. Your tracker shouldn't either.”**

CycleSense is a modern, uncertainty-aware menstrual cycle and PCOS/PCOD pattern tracking web application built specifically for users with irregular cycles.

Unlike traditional period trackers that enforce a rigid, naive 28-day model, CycleSense analyzes your actual historical dispersion, recency, and distribution to deliver shaded probability windows with transparent confidence scoring.

---

## 🌟 Key Features

- **Uncertainty-Aware Prediction Engine**:
  - Blends historical **median cycle length** with an **exponential recency-weighted mean** to prevent outlier skew.
  - Computes the **Interquartile Range (IQR)** and **standard deviation ($\sigma$)** to scale realistic, shaded probability windows (e.g., `10–25 September`).
  - Displays dynamic **Confidence: High / Medium / Low / Baseline** indicators with clear mathematical explanations.
- **Dynamic Dashboard**:
  - Active cycle counter (e.g. `Day 42`), status indicators (*"Longer than your recent pattern"*), and 6 dynamic statistics cards (Last period, Current length, Average, Shortest, Longest, Variability).
- **Interactive Period Calendar**:
  - Monthly calendar displaying period bleeding intensity (Spotting, Light, Medium, Heavy), shaded prediction windows, and an interactive date inspection drawer.
- **Cycle Analytics & Trendlines**:
  - Recharts area and bar charts with median and average reference lines, paired with a complete historical cycle chronology table.
- **Symptom Pattern Tracker**:
  - Multi-dimensional symptom tracking with severity scale (Mild, Moderate, Severe), frequency breakdown charts, and pre-period correlation insights.
- **Intelligent Insights**:
  - Factual, non-diagnostic pattern detection (*“Observed pattern in your logged data”*) and concrete doctor discussion prompts.
- **Doctor-Ready Health Summary (PDF Export)**:
  - Print-ready clinical summary report designed for OB/GYN and endocrinologist appointments.
- **Demo Presets & Data Portability**:
  - Ships with 4 interactive presets (PCOS irregular, Post-pill, Regular, Clean state), full LocalStorage persistence, and JSON backup export/import.
- **Medical Safety First**:
  - Strictly non-diagnostic language throughout, persistent safety policies, and clinical boundary statements.

---

## 🛠️ Technology Stack

- **Framework**: [React 18 / 19](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts & Data Viz**: [Recharts](https://recharts.org/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **State & Persistence**: React Context + `localStorage`

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/soham5022/CycleSense.git
cd CycleSense

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🛡️ Medical Disclaimer

**CycleSense is an educational and self-tracking tool. It does not diagnose PCOS, PCOD, endometriosis, or any medical condition, nor does it replace professional healthcare advice.** Always consult a qualified medical provider regarding persistent cycle irregularities, severe pelvic pain, or hormonal concerns.

---

## 📄 License

MIT License.


## Device profiles · portfolio build

Run `npm ci` then `npm run dev` on localhost with Node 24. Choose **Demo · Open profile** and create a profile. Check persistence by saving an entry, locking, then unlocking with the same name and password. Run `node --test tests/workspace.test.mjs` to check isolation and reloads.

Demo mode uses sample data and discards edits on reload. New profiles use password-encrypted browser storage, isolated from legacy sample keys. Existing legacy records are left untouched and are not imported. There is no remote account, email reset or cross-device sync. Clearing site storage removes the profiles. Keep one editing tab open at a time. Opened pages can access the unlocked data. Use sample information for portfolio presentations.
