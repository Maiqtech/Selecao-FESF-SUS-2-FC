'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTaskStore, Task } from '../../store/taskStore'
import { useAuthStore } from '../../store/authStore'
import TaskForm from '../../components/TaskForm'

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendente',
  in_progress: 'Em Progresso',
  done: 'Concluída',
}

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  in_progress: '#3b82f6',
  done: '#10b981',
}

export default function TasksPage() {
  const router = useRouter()
  const token = useAuthStore((s) => s.token)
  const clearToken = useAuthStore((s) => s.clearToken)
  const { tasks, loading, fetchTasks, createTask, updateTask, deleteTask } = useTaskStore()

  const [editingId, setEditingId] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editStatus, setEditStatus] = useState('')

  useEffect(() => {
    if (!token) {
      router.push('/login')
      return
    }
    fetchTasks()
  }, [token])

  const handleCreate = async (data: { title: string; description: string; status: string }) => {
    await createTask(data)
  }

  const startEdit = (task: Task) => {
    setEditingId(task.id)
    setEditTitle(task.title)
    setEditStatus(task.status)
  }

  const saveEdit = async (id: number) => {
    await updateTask(id, { title: editTitle, status: editStatus })
    setEditingId(null)
  }

  const handleLogout = () => {
    clearToken()
    router.push('/login')
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '1.5rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid #e2e8f0',
        }}
      >
        <h1 style={{ margin: 0, color: '#1e40af' }}>Tasks FESF-SUS</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: '0.4rem 1rem',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Sair
        </button>
      </div>

      <div
        style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: 8,
          padding: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <h3 style={{ marginTop: 0 }}>Nova Task</h3>
        <TaskForm onSubmit={handleCreate} />
      </div>

      {loading ? (
        <p>Carregando tasks...</p>
      ) : tasks.length === 0 ? (
        <p style={{ color: '#64748b' }}>Nenhuma task criada ainda.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                padding: '1rem',
                marginBottom: '0.75rem',
                background: 'white',
              }}
            >
              {editingId === task.id ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{ padding: '0.4rem', border: '1px solid #cbd5e1', borderRadius: 4, flex: 1 }}
                  />
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    style={{ padding: '0.4rem', border: '1px solid #cbd5e1', borderRadius: 4 }}
                  >
                    <option value="pending">Pendente</option>
                    <option value="in_progress">Em Progresso</option>
                    <option value="done">Concluída</option>
                  </select>
                  <button
                    onClick={() => saveEdit(task.id)}
                    style={{ padding: '0.4rem 0.8rem', background: '#10b981', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                  >
                    Salvar
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    style={{ padding: '0.4rem 0.8rem', background: '#64748b', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ fontSize: 16 }}>{task.title}</strong>
                    <span
                      style={{
                        marginLeft: 8,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 12,
                        fontSize: 12,
                        background: STATUS_COLORS[task.status] + '20',
                        color: STATUS_COLORS[task.status],
                        fontWeight: 600,
                      }}
                    >
                      {STATUS_LABELS[task.status] || task.status}
                    </span>
                    {task.description && (
                      <p style={{ margin: '0.3rem 0 0', color: '#64748b', fontSize: 14 }}>{task.description}</p>
                    )}
                    <p style={{ margin: '0.3rem 0 0', color: '#94a3b8', fontSize: 12 }}>
                      Criada em: {new Date(task.created_at).toLocaleString('pt-BR')}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      onClick={() => startEdit(task)}
                      style={{ padding: '0.3rem 0.6rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13 }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      style={{ padding: '0.3rem 0.6rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13 }}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
