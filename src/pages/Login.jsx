import { useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import { login, saveSession } from '../api.js'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setSession } = useOutletContext()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const notice = location.state?.registered ? 'Cuenta creada. Ya puedes entrar.' : ''

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.email || !form.password) {
      setError('Introduce el email y la contraseña.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const data = await login(form.email, form.password)
      saveSession(data)
      setSession(data)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card card mx-auto">
        <div className="card-body p-4 p-md-5">
          <div className="auth-icon mb-3">📚</div>
          <h1 className="h3 mb-2">Bienvenido de nuevo</h1>
          <p className="text-muted mb-4">Entra en tu cuenta de Mangashop.</p>

          {notice && <div className="alert alert-success" role="alert">{notice}</div>}
          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" type="email" className="form-control form-control-lg"
                autoComplete="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="form-label">Contraseña</label>
              <input id="password" name="password" type="password" className="form-control form-control-lg"
                autoComplete="current-password" value={form.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-brand btn-lg w-100" disabled={loading}>
              {loading ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
          <p className="text-center text-muted mt-4 mb-0">
            ¿Todavía no tienes cuenta? <Link to="/register">Regístrate</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
