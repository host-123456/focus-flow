import { useState, useEffect, useRef } from 'react'

export function useTodos() {
  const [todos, setTodos] = useState([])
  const initialized = useRef(false)

  useEffect(() => {
    const saved = localStorage.getItem('focus-flow-todos')
    if (saved) {
      setTodos(JSON.parse(saved))
    }
    initialized.current = true
  }, [])

  useEffect(() => {
    if (initialized.current) {
      localStorage.setItem('focus-flow-todos', JSON.stringify(todos))
    }
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos(prev => [...prev, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return { todos, addTodo, toggleTodo, deleteTodo }
}
