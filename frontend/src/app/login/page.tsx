'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { useAuthStore } from '../../store/authStore'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const router = useRouter()
  const setToken = useAuthStore((s) => s.setToken)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      let response
      if (isRegister) {
        response = await axios.post(`${API_URL}/auth/register`, { username, password })
      } else {
        const formData = new FormData()
        formData.append('username', username)
        formData.append('password', password)
        response = await axios.post(`${API_URL}/auth/login`, formData)
      }
      setToken(response.data.access_token)
      router.push('/tasks')
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.detail || 'Erro ao autenticar')
      } else {
        setError('Erro inesperado')
      }
    }
  }

  const containerStyle: React.CSSProperties = {
    maxWidth: 400,
    margin: '100px auto',
    padding: '2rem',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  }

  const inputStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    padding: '0.5rem',
    marginBottom: '1rem',
    border: '1px solid #cbd5e1',
    borderRadius: 4,
    fontSize: 16,
    boxSizing: 'border-box',
  }

  return (
    <div style={containerStyle}>
      <h1 style={{ marginBottom: '1.5rem', color: '#1e40af' }}>
        {isRegister ? 'Criar Conta' : 'Login'} — FESF-SUS
      </h1>
      <form onSubmit={handleSubmit}>
        <label>Usuário</label>
        <input
          style={inputStyle}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoComplete="username"
        />
        <label>Senha</label>
        <input
          type="password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            background: '#1e40af',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            fontSize: 16,
            cursor: 'pointer',
          }}
        >
          {isRegister ? 'Cadastrar' : 'Entrar'}
        </button>
      </form>
      <button
        onClick={() => setIsRegister(!isRegister)}
        style={{
          marginTop: '1rem',
          width: '100%',
          padding: '0.5rem',
          background: 'transparent',
          border: '1px solid #cbd5e1',
          borderRadius: 4,
          cursor: 'pointer',
        }}
      >
        {isRegister ? 'Já tenho conta — Entrar' : 'Criar nova conta'}
      </button>
    </div>
  )
}
