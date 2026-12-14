import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api.js'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', apellidos: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.')
      return
    }
    if (!form.email) {
      setError('Introduce tu email.')
      return
    }
    if (form.password.length < 12) {
      setError('La contraseña debe tener al menos 12 caracteres.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await register({
        name: form.name.trim(),
        apellidos: form.apellidos.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      navigate('/login', { state: { registered: true } })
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
          <div className="auth-icon mb-3">✨</div>
          <h1 className="h3 mb-2">Crea tu cuenta</h1>
          <p className="text-muted mb-4">Únete a la comunidad de Mangashop.</p>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Nombre</label>
              <input id="name" name="name" type="text" className="form-control form-control-lg"
                autoComplete="given-name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label htmlFor="apellidos" className="form-label">Apellidos</label>
              <input id="apellidos" name="apellidos" type="text" className="form-control form-control-lg"
                autoComplete="family-name" value={form.apellidos} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" type="email" className="form-control form-control-lg"
                autoComplete="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="form-label">Contraseña</label>
              <input id="password" name="password" type="password" className="form-control form-control-lg"
                autoComplete="new-password" value={form.password} onChange={handleChange} required />
              <div className="form-text">Mínimo 12 caracteres (igual que en la API).</div>
            </div>
            <button type="submit" className="btn btn-brand btn-lg w-100" disabled={loading}>
              {loading ? 'Creando cuenta…' : 'Registrarse'}
            </button>
          </form>
          <p className="text-center text-muted mt-4 mb-0">
            ¿Ya tienes cuenta? <Link to="/login">Entra aquí</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
