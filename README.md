# Bhasha Setu ("Language Bridge")

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Powered-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/Offline-PWA-orange)

> **A Real-Time Multilingual Speech & Classroom Pedagogy Bridge for Primary Education (Classes 1–5)**  
> Aligned with India's National Education Policy (NEP 2020).

---

## 1. Overview & Pedagogical Purpose

Primary school teachers in India are frequently posted to classrooms where the student's mother tongue differs from the teacher's language. Under **NEP 2020**, foundational education in the child's home language is paramount, yet teachers often lack real-time classroom tools to translate instructions or present core vocabulary in the child's mother tongue.

**Bhasha Setu** bridges this gap:
- **Languages (Phase 1, Hard-Scoped):** **Kannada (`kn`)**, **Hindi (`hi`)**, and **English (`en`)**.
- **Child-Friendly Pedagogical Simplification:** Output vocabulary is tailored to Classes 1–5 comprehension (avoiding formal/archaic registers).
- **Simultaneous Dual-Display:** Shows source and target text side by side with English phonetic pronunciation.
- **Offline PWA Architecture:** Works seamlessly in remote/low-connectivity government schools by caching the app shell, 24+ starter classroom lessons, and 50 recent translation memories in client IndexedDB.
- **Student Privacy by Design:** No student-facing login accounts. Students interact directly through the teacher's device in shared screen or **Flashcard Mode**.

---

## 2. Application Preview

Bhasha Setu provides a simple, classroom-friendly interface designed to help teachers bridge language barriers and make learning more accessible.

### Landing Page
![Bhasha Setu Landing Page](screenshots/landing-page.png)

### Live Classroom Translation
![Live Translation Interface](screenshots/live-translation.png)

### Multilingual Content Library
![Content Library](screenshots/content-library.png)

### Interactive Flashcard Mode
![Flashcard Learning Mode](screenshots/flashcards.png)

---

## 3. System Architecture


```mermaid
flowchart TD
    Teacher["Teacher: Speech or Text Input"]

    subgraph Frontend["Frontend - React + TypeScript"]
        UI["Classroom Interface"]
        TS["Translation Service"]
        Speech["Browser Web Speech API"]
        Cache["IndexedDB Offline Cache"]
        SW["Service Worker"]
    end

    subgraph Backend["Backend - Node.js + Express"]
        API["REST API"]
        Engine["Translation and Pedagogical Logic"]
        Lessons["Seeded Classroom Lessons"]
        Schools["Seeded School Data"]
    end

    Provider["Optional External Translation Provider<br/>IndicTrans2 API"]

    Output["Dual-Language Text Output"]
    Audio["Spoken Language Output"]

    Teacher --> UI
    UI --> TS
    TS --> Speech
    TS <--> Cache
    SW --> Cache
    TS <--> API
    API --> Engine
    Engine --> Lessons
    Engine --> Schools
    Engine -. Optional integration .-> Provider
    TS --> Output
    TS --> Audio
```
### Architecture Notes

- **Frontend:** React and TypeScript provide the teacher-facing classroom interface.
- **Translation Service:** Acts as the central layer connecting the interface with speech capabilities, offline storage and backend APIs.
- **Backend:** Express.js handles API requests and provides application services and seeded classroom data.
- **Speech:** Browser Web Speech API provides speech recognition and spoken output, subject to browser and language support.
- **Offline Support:** IndexedDB and the Service Worker support locally cached application resources and classroom content.
- **External Integration:** IndicTrans2 can be configured through environment variables as an optional translation provider.

**Note:** External AI services and Supabase connectivity require their respective configuration. The architecture diagram represents the application design, not a claim that every external service is currently connected.

---

## 4. Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Design Tokens:** Deep Saffron/Amber (`#F4A340`), Indigo-Blue (`#2B3A67`), Soft Off-White (`#FBF8F3`), Rounded 12–16px, Minimum 48px Touch Targets
- **Routing:** React Router v6 with 100% `React.lazy` + `Suspense` code splitting
- **State Management:** React Context + Hooks (`AuthContext`, `LanguageContext`, `LessonContext`)
- **Server-State Fetching:** `@tanstack/react-query`
- **Speech & Translation:** Unified `translationService.ts` abstraction layer with browser Web Speech API + AI4Bharat IndicTrans2 / IndicWhisper / IndicTTS endpoints
- **Offline Storage:** Service Worker (`public/sw.js`) + Native browser IndexedDB (`BhashaSetuCacheDB`)
- **Backend:** Express.js REST API with mock/Supabase compatible endpoints

---

## Project Structure

```text
bhasha-setu/
│
├── public/                  # Static assets and PWA files
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   └── sw.js
│
├── server/                  # Express backend
│   ├── index.js
│   └── seedData.js
│
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/
│   │   ├── flashcards/
│   │   ├── illustrations/
│   │   ├── layout/
│   │   ├── library/
│   │   └── translation/
│   │
│   ├── contexts/            # Application state contexts
│   ├── hooks/               # Custom React hooks
│   ├── i18n/                # Language configuration
│   ├── pages/               # Application pages and routes
│   ├── services/            # API, translation and storage services
│   ├── types/               # TypeScript definitions
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── screenshots/             # Application screenshots
├── .env.example             # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Complete Page Structure (15 Routes)

1. **`/` (Landing Page):** Problem vs solution comparison, NEP 2020 alignment badge, interactive demo preview, testimonials from government primary teachers, pricing teaser.
2. **`/login` & `/signup`:** Teacher authentication, Google OAuth mock, and instant 1-click **Demo Teacher** and **Demo Coordinator** login buttons.
3. **`/onboarding`:** 3-step setup wizard: School selection (searchable pre-seeded Karnataka & Delhi schools or custom school creation), primary teaching language, and student bridge languages.
4. **`/dashboard`:** Teacher command center, active language bridge pill, quick live translation launcher, daily classroom phrase suggestions, offline status.
5. **`/translate` (Live Translation Session):**
   - Two-column desktop / stacked mobile layout with directional arrow.
   - Dominant 80px circular pulsing microphone button.
   - Real-time interim transcript display while speaking.
   - Simultaneous side-by-side display of source and translated text.
   - Automatic spoken audio in student mother tongue.
   - Scrollable session dialogue log with audio replay and bookmarking.
   - End Session modal with duration, exchange count, and summary save.
6. **`/library` (Content Library):** 24+ starter items across 4 categories (Numbers, Greetings, Classroom Instructions, Basic Objects) in Kannada, Hindi, and English with audio and skeleton loading states.
7. **`/library/flashcards` (Flashcard Presentation Mode):** Zero-chrome full-screen view for classroom tablets and projectors with card flip, audio, and keyboard controls.
8. **`/library/saved` (My Lesson Set):** Manage customized card playlists with direct launch into Flashcard Mode.
9. **`/history` (Session History):** View past classroom sessions, duration, exchange counts, and replay audio from past student exchanges.
10. **`/admin` (Coordinator Metrics Dashboard):** Role-guarded dashboard displaying aggregate district metrics (active teachers, schools, dialogue frequency, top language pairs, weekly session trends).
11. **`/admin/teachers` (Admin Teacher Roster):** Read-only table of registered teachers under school clusters with CSV export.
12. **`/pricing` (For Schools & Districts):** Institutional licensing tiers (Teacher Pilot, School Cluster, State Education Dept) and institutional lead capture form.
13. **`/demo` (Guest Demo Widget):** No-login translation trial capped at 5 translations with upgrade prompt.
14. **`/settings` (Account Settings):** Teacher profile, default language bridge selection, IndexedDB offline cache manager.
15. **`*` (404 Not Found):** Educational 404 page with navigation back to safety.

---

## 6. Local Setup & Execution

### Prerequisites
- Node.js v18+ (tested on Node v24.11.0)
- npm v9+

### Installation
```bash
# Clone or navigate to the repository
cd bhasha-setu

# Install dependencies
npm install
```

### Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Key configuration parameters:
- `PORT`: Port for Express backend server (default: `3001`)
- `INDIC_TRANS_API_URL`: Optional AI4Bharat IndicTrans2 endpoint URL
- `INDIC_AUTH_KEY`: Optional AI4Bharat Authorization Key (defaults to internal offline pedagogical engine if omitted)
- `VITE_SUPABASE_URL`: Optional Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Optional Supabase anonymous key

### Running the Application
```bash
# Run both the Express backend (:3001) and Vite frontend (:5173) concurrently:
npm run dev

# Or run separately:
npm run dev:server  # Runs Express API on http://localhost:3001
npm run dev:client  # Runs Vite dev server on http://localhost:5173
```

### Production Build
```bash
npm run build
```

---

## 7. Accessibility & Classroom Optimization

- **Touch Targets:** All primary buttons and interactive selectors enforce a minimum 48px touch target (`touch-target`), with the primary microphone button exceeding 80px diameter.
- **Visual Palette:** Deep saffron/amber (`#F4A340`) for pedagogical actions, indigo-blue (`#2B3A67`) for navigation, and soft off-white (`#FBF8F3`) background to reduce glare in classroom tablet environments.
- **Illustration Standard:** Strictly illustrated diverse characters (no photorealistic imagery of real children, no flags or political symbols).
