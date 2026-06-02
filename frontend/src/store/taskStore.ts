import { create } from 'zustand'
import axios from 'axios'
import { useAuthStore } from './authStore'

export interface Task {
  id: number
  title: string
  description: string | null
  status: string
  created_at: string
}

interface TaskState {
  tasks: Task[]
  loading: boolean
  fetchTasks: () => Promise<void>
  createTask: (task: { title: string; description?: string; status?: string }) => Promise<void>
  updateTask: (id: number, task: Partial<Pick<Task, 'title' | 'description' | 'status'>>) => Promise<void>
  deleteTask: (id: number) => Promise<void>
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const authHeaders = () => {
  const token = useAuthStore.getState().token
  return { Authorization: `Bearer ${token}` }
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loading: false,

  fetchTasks: async () => {
    set({ loading: true })
    const res = await axios.get<Task[]>(`${API_URL}/tasks/`, { headers: authHeaders() })
    set({ tasks: res.data, loading: false })
  },

  createTask: async (task) => {
    const res = await axios.post<Task>(`${API_URL}/tasks/`, task, { headers: authHeaders() })
    set((state) => ({ tasks: [...state.tasks, res.data] }))
  },

  updateTask: async (id, task) => {
    const res = await axios.put<Task>(`${API_URL}/tasks/${id}`, task, { headers: authHeaders() })
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? res.data : t)),
    }))
  },

  deleteTask: async (id) => {
    await axios.delete(`${API_URL}/tasks/${id}`, { headers: authHeaders() })
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }))
  },
}))
