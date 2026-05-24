const API_BASE = 'http://localhost:5173/api'

async function request(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }
  if (response.status === 204) {
    return null
  }
  return response.json()
}

export async function fetchTodos() {
  return request(`${API_BASE}/todos`)
}

export async function createTodo(todo) {
  return request(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo)
  })
}

export async function updateTodo(id, updates) {
  return request(`${API_BASE}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  })
}

export async function deleteTodo(id) {
  return request(`${API_BASE}/todos/${id}`, {
    method: 'DELETE'
  })
}
