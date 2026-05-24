import { useState } from 'react'

export default function TodoList({ todos, onAdd, onToggle, onDelete }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAdd(input.trim())
      setInput('')
    }
  }

  return (
    <div className="todo-list">
      <h2>My Tasks</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.length === 0 ? (
          <li style={{ justifyContent: 'center', opacity: 0.5, border: 'none' }}>No tasks yet</li>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              <span style={{ wordBreak: 'break-word', overflow: 'hidden' }}>{todo.text}</span>
              <button onClick={() => onDelete(todo.id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
