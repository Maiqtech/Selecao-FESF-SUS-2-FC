'use client'
import { useState } from 'react'

interface TaskFormProps {
  onSubmit: (data: { title: string; description: string; status: string }) => Promise<void>
}

export default function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('pending')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await onSubmit({ title, description, status })
    setTitle('')
    setDescription('')
    setStatus('pending')
    setLoading(false)
  }

  const inputStyle: React.CSSProperties = {
    padding: '0.4rem 0.6rem',
    border: '1px solid #cbd5e1',
    borderRadius: 4,
    fontSize: 14,
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ ...inputStyle, minWidth: 200 }}
        data-testid="title-input"
      />
      <input
        placeholder="Descrição (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ ...inputStyle, minWidth: 200 }}
        data-testid="desc-input"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={inputStyle}
        data-testid="status-select"
      >
        <option value="pending">Pendente</option>
        <option value="in_progress">Em Progresso</option>
        <option value="done">Concluída</option>
      </select>
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: '0.4rem 1rem',
          background: '#1e40af',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Criando...' : 'Criar Task'}
      </button>
    </form>
  )
}
