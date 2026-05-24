import React, { useState } from 'react'
import TodoList from './components/TodoList'
import Timer from './components/Timer'
import Stats from './components/Stats'
import { useTodos } from './hooks/useTodos'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header style={{ position: 'relative', zIndex: 200 }}>
        <h1>Focus Flow</h1>
        <button
          className="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>
      <main>
        <div className="left-panel">
          <TodoList todos={todos} onAdd={addTodo} onToggle={toggleTodo} onDelete={deleteTodo} />
        </div>
        <div className="right-panel">
          <Timer />
          <Stats todos={todos} />
        </div>
      </main>
    </div>
  )
}

export default App
