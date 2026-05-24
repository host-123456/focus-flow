import { useState } from 'react'

export default function Stats({ todos }) {
  const [showDetails, setShowDetails] = useState(false)

  const total = todos.length
  const completed = todos.filter(t => t.completed).length
  const pending = total - completed
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="stats" style={{ position: 'relative' }}>
      <h2>Statistics</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        style={{ zIndex: 999, position: 'relative' }}
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
      </button>

      {showDetails && (
        <div className="details-panel" style={{ position: 'absolute', bottom: '100%', right: 0, zIndex: 100 }}>
          <h3>Recent Tasks</h3>
          <ul>
            {todos.slice(-5).map(todo => (
              <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                {todo.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
