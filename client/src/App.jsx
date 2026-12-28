import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const TOKEN_KEY = 'assistance4x4_token'
const initialForm = { nom: '', email: '', password: '', telephone: '' }

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'La requête a échoué. Réessayez.')
  return data
}

function validate(form, isRegister) {
  if (isRegister && !form.nom.trim()) return 'Le nom complet est obligatoire.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Saisissez une adresse e-mail valide.'
  if (!form.password) return 'Le mot de passe est obligatoire.'
  if (isRegister && form.password.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères.'
  if (isRegister && form.telephone.trim().length > 20) return 'Le numéro de téléphone ne peut pas dépasser 20 caractères.'
  return ''
}

function Brand() {
  return <a className="brand" href="/" aria-label="Assistance 4x4, accueil">
    <span className="brand-mark" aria-hidden="true">4×4</span>
    <span>Assistance <strong>4x4</strong></span>
  </a>
}

function AuthPage({ mode, onAuthenticated }) {
  const isRegister = mode === 'register'
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setError('')
    setSuccess('')
  }

  async function submit(event) {
    event.preventDefault()
    const validationError = validate(form, isRegister)
    if (validationError) {
      setError(validationError)
      return
    }
    setBusy(true)
    setError('')
    setSuccess('')
    try {
      const payload = isRegister
        ? { nom: form.nom.trim(), email: form.email.trim(), password: form.password, telephone: form.telephone.trim() }
        : { email: form.email.trim(), password: form.password }
      const result = await request(`/api/auth/${mode}`, { method: 'POST', body: JSON.stringify(payload) })
      if (isRegister) {
        setSuccess('Compte créé avec succès. Vous pouvez maintenant vous connecter.')
        setForm(initialForm)
      } else {
        localStorage.setItem(TOKEN_KEY, result.token)
        onAuthenticated(result.user)
      }
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  return <main className="auth-layout">
    <section className="auth-intro">
      <div className="intro-content">
        <div className="eyebrow"><span className="status-dot" /> Votre sécurité, notre priorité</div>
        <h1>Sur la route,<br />vous n’êtes <em>pas seul.</em></h1>
        <p>Créez votre compte pour accéder à l’assistance 4x4, où que votre trajet vous mène.</p>
        <div className="intro-rule" />
        <div className="intro-note"><span aria-hidden="true">↗</span> Une communauté prête à vous aider.</div>
      </div>
      <div className="terrain-lines" aria-hidden="true"><i /><i /><i /><i /></div>
    </section>
    <section className="auth-panel">
      <div className="panel-top"><Brand /><span className="secure-label"><span aria-hidden="true">⌑</span> Connexion sécurisée</span></div>
      <div className="form-wrap">
        <div className="form-heading">
          <span className="form-kicker">{isRegister ? 'BIENVENUE À BORD' : 'ESPACE MEMBRE'}</span>
          <h2>{isRegister ? 'Créer un compte' : 'Content de vous revoir'}</h2>
          <p>{isRegister ? 'Quelques informations et vous êtes prêt.' : 'Connectez-vous pour continuer.'}</p>
        </div>
        <form onSubmit={submit} noValidate>
          {isRegister && <label>Nom complet<input autoComplete="name" name="nom" value={form.nom} onChange={update} placeholder="Ex. Camille Martin" required /></label>}
          <label>Adresse e-mail<input autoComplete="email" name="email" type="email" value={form.email} onChange={update} placeholder="vous@exemple.fr" required /></label>
          {isRegister && <label>Numéro de téléphone <span className="optional">FACULTATIF</span><input autoComplete="tel" name="telephone" type="tel" value={form.telephone} onChange={update} placeholder="06 12 34 56 78" /></label>}
          <label>Mot de passe<input autoComplete={isRegister ? 'new-password' : 'current-password'} name="password" type="password" value={form.password} onChange={update} placeholder={isRegister ? '8 caractères minimum' : 'Votre mot de passe'} minLength={isRegister ? 8 : undefined} required /></label>
          {error && <div className="notice error" role="alert">{error}</div>}
          {success && <div className="notice success" role="status">{success}</div>}
          <button className="submit-button" disabled={busy} type="submit">{busy ? 'Un instant…' : isRegister ? 'Créer mon compte' : 'Se connecter'} <span aria-hidden="true">→</span></button>
        </form>
        <p className="switch-mode">{isRegister ? 'Vous avez déjà un compte ?' : 'Pas encore de compte ?'} <a href={isRegister ? '/login' : '/register'}>{isRegister ? 'Se connecter' : 'Créer un compte'}</a></p>
        <div className="form-foot"><span>Vos informations restent confidentielles.</span><span>© Assistance 4x4</span></div>
      </div>
    </section>
  </main>
}

function AccountPage({ user, onLogout }) {
  return <main className="account-page">
    <header className="account-header"><Brand /><button className="logout-button" onClick={onLogout}>Déconnexion <span aria-hidden="true">↗</span></button></header>
    <section className="account-card">
      <div className="account-icon" aria-hidden="true">✓</div>
      <span className="form-kicker">SESSION ACTIVE</span>
      <h1>Bonjour, {user.nom}.</h1>
      <p>Vous êtes connecté à votre compte Assistance 4x4.</p>
      <dl className="profile-details"><div><dt>Adresse e-mail</dt><dd>{user.email}</dd></div>{user.telephone && <div><dt>Téléphone</dt><dd>{user.telephone}</dd></div>}</dl>
    </section>
  </main>
}

function App() {
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))
  const path = window.location.pathname
  const mode = path === '/register' ? 'register' : 'login'

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return
    request('/api/auth/me').then((result) => setUser(result.user)).catch(() => localStorage.removeItem(TOKEN_KEY)).finally(() => setCheckingSession(false))
  }, [])

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    window.history.replaceState({}, '', '/login')
  }

  function authenticated(userData) {
    window.history.replaceState({}, '', '/')
    setUser(userData)
  }

  if (checkingSession) return <div className="loading-screen" aria-label="Vérification de la session"><span className="loading-mark">4×4</span></div>
  if (user) return <AccountPage user={user} onLogout={logout} />
  return <AuthPage mode={mode} onAuthenticated={authenticated} />
}

export default App
