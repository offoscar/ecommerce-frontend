import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { clearSession, getSession } from './api.js'

export default function App() {
  const [session, setSession] = useState(getSession())
  const navigate = useNavigate()

  const logout = () => {
    clearSession()
    setSession(null)
    navigate('/')
  }

  return (
    <div className="app-shell">
      <nav className="navbar navbar-expand-lg app-navbar">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <span className="brand-mark">M</span> Mangashop
          </Link>
          <div className="navbar-nav ms-auto align-items-lg-center">
            <Link className="nav-link" to="/">Inicio</Link>
            {session ? (
              <>
                <span className="nav-link">Hola, {session.user?.name}</span>
                <button type="button" className="btn btn-outline-brand btn-sm ms-lg-3" onClick={logout}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link className="nav-link" to="/login">Login</Link>
                <Link className="btn btn-outline-brand btn-sm ms-lg-3" to="/register">Registro</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="container py-5">
        <Outlet context={{ session, setSession }} />
      </main>

      <footer className="app-footer py-4 text-center">
        <div className="container">Mangashop · Desarrollo Web Full Stack · Curso 2026-2027</div>
      </footer>
    </div>
  )
}
