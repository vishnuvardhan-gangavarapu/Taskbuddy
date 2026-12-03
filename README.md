# Task Buddy

**Your friendly Task Manager** — A lightweight, distraction-free To-Do List and Focus Timer web application designed for learners and developers upskilling in technology. Built with **React**, **JavaScript**, and a custom **Liquid Glassmorphism UI** in pure CSS.

---

## Features

- **Liquid Glassmorphism UI:** Frosted translucent cards, floating ambient light orbs, smooth entry animations, and interactive hover effects across desktop and mobile devices.
- **Pure To-Do List Workflow:** Add tasks with **Priority** (`High`, `Medium`, `Low`) and **Tech Category** (`General`, `Frontend`, `Backend`, `DSA`, `Projects`) tags using custom glass dropdown menus.
- **Accurate Local Dates:** Automatically displays today's live date in the header and stamps every task with its creation date.
- **Task Completion & Progress Bar:** Mark tasks as **Complete** or **Undo**, delete individual items, clear all tasks at once, and track completion percentage in real time.
- **Round Clock Focus Timer:** Built-in circular progress timer with quick presets (`25m`, `15m`, `5m`) and a custom minute input to stay consistent during study and coding sessions.
- **Local Storage Persistence:** Automatically saves your tasks in the browser so your list stays intact across page reloads.

---

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`, `useRef`)
- **Styling:** Plain CSS3 (Glassmorphism `backdrop-filter`, CSS Variables, Keyframe Animations, Flexbox, Responsive Media Queries)
- **Build Tool:** Vite

---

## Project Structure

```text
Taskbuddy/
├── public/
├── src/
│   ├── components/
│   │   ├── Taskform.jsx        # Task input bar & custom Liquid Glass dropdowns
│   │   ├── TaskList.jsx        # Task cards with Complete/Undo & Delete actions
│   │   ├── ProgressTracker.jsx # Real-time completion counter & progress bar
│   │   └── StudyTimer.jsx      # Round clock Focus Timer with presets & custom input
│   ├── App.jsx                 # Main state management & localStorage sync
│   ├── App.css                 # Liquid Glass UI, hover animations & responsive styles
│   └── main.jsx                # React entry point
├── index.html
├── package.json
└── README.md