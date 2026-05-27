import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { loadUsers, saveUsers } from '../utils/storage'

export default function AuthScreen() {
  const { setUser } = useApp()
  const [tab,      setTab]      = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')

  const handle = () => {
    setError('')
    if (!username.trim() || !password.trim()) { setError('Completa todos los campos.'); return }
    const users = loadUsers()

    if (tab === 'register') {
      if (password !== confirm)  { setError('Las contraseñas no coinciden.'); return }
      if (users[username])       { setError('Ese usuario ya existe.'); return }
      if (username.length < 3)   { setError('Mínimo 3 caracteres en el usuario.'); return }
      users[username] = { password, createdAt: Date.now() }
      saveUsers(users)
      setUser(username)
    } else {
      if (!users[username] || users[username].password !== password) {
        setError('Usuario o contraseña incorrectos.'); return
      }
      setUser(username)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Grid de fondo */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(240,237,232,0.03) 80px),
            repeating-linear-gradient(0deg,  transparent, transparent 79px, rgba(240,237,232,0.03) 80px)
          `
        }}
      />

      <div className="relative z-10 bg-surface border border-white/10 p-10 w-[380px] max-w-[95vw]">
        {/* Logo */}
        <div className="font-serif text-3xl font-bold text-accent mb-1">本棚</div>
        <div className="text-xs text-muted uppercase tracking-[3px] mb-8">
          MangaShelf · Organiza tu colección
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-6">
          {['login', 'register'].map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setError('') }}
              className={`flex-1 py-2 text-xs font-semibold uppercase tracking-widest transition-colors
                ${tab === t
                  ? 'text-accent border-b-2 border-accent -mb-px'
                  : 'text-muted hover:text-paper'}`}
            >
              {t === 'login' ? 'Entrar' : 'Crear cuenta'}
            </button>
          ))}
        </div>

        {/* Campos */}
        <div className="mb-4">
          <label className="field-label">Usuario</label>
          <input
            className="field-input"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handle()}
            placeholder="tu_usuario"
            autoComplete="username"
          />
        </div>
        <div className="mb-4">
          <label className="field-label">Contraseña</label>
          <input
            type="password"
            className="field-input"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handle()}
            autoComplete={tab === 'register' ? 'new-password' : 'current-password'}
          />
        </div>
        {tab === 'register' && (
          <div className="mb-4">
            <label className="field-label">Confirmar contraseña</label>
            <input
              type="password"
              className="field-input"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handle()}
              autoComplete="new-password"
            />
          </div>
        )}

        <button className="btn-primary mt-2" onClick={handle}>
          {tab === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
        </button>

        {error && (
          <div className="mt-3 text-sm text-accent border border-accent/30 bg-accent/8 px-3 py-2">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}
