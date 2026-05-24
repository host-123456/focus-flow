# Focus Flow

A beautiful Todo + Pomodoro Timer web app to help you stay focused and productive.
A beautiful Todo + Pomodoro Timer web app to help you stay focused and productive.

## Features

- **Todo Management**: Add, complete, and delete tasks
- **Pomodoro Timer**: 25-minute focus sessions with 5-minute breaks
- **Statistics Dashboard**: Track your productivity with visual stats
- **Dark Mode**: Easy on the eyes for late-night work sessions

## Quick Start

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at [http://localhost:5173](http://localhost:5173).

## Tech Stack

- React 18
- Vite
- LocalStorage for persistence

## Project Structure

```
focus-flow/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── TodoList.jsx
│   │   ├── Timer.jsx
│   │   └── Stats.jsx
│   ├── hooks/
│   │   └── useTodos.js
│   └── api/
│       └── todos.js
└── README.md
```

## License

MIT
