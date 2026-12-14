import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'

const shonen = [
  { id: 1, titulo: 'One Piece', genero: 'Aventura', precio: 9.99, imagen: '/covers/one-piece.jpg' },
  { id: 2, titulo: 'Naruto', genero: 'Acción', precio: 8.99, imagen: '/covers/naruto.jpg' },
  { id: 3, titulo: 'Dragon Ball', genero: 'Acción', precio: 8.99, imagen: '/covers/dragon-ball.jpg' },
  { id: 5, titulo: 'Jujutsu Kaisen', genero: 'Sobrenatural', precio: 10.99, imagen: '/covers/jujutsu-kaisen.jpg' },
  { id: 11, titulo: 'Demon Slayer', genero: 'Sobrenatural', precio: 10.99, imagen: '/covers/demon-slayer.jpg' },
  { id: 12, titulo: 'My Hero Academia', genero: 'Superhéroes', precio: 9.99, imagen: '/covers/my-hero-academia.jpg' },
]

const seinen = [
  { id: 6, titulo: 'Berserk', genero: 'Oscuro', precio: 11.99, imagen: '/covers/berserk.jpg' },
  { id: 7, titulo: 'Vinland Saga', genero: 'Histórico', precio: 11.99, imagen: '/covers/vinland-saga.jpg' },
  { id: 8, titulo: 'Vagabond', genero: 'Histórico', precio: 11.99, imagen: '/covers/vagabond.jpg' },
  { id: 9, titulo: 'Monster', genero: 'Thriller', precio: 10.99, imagen: '/covers/monster.jpg' },
  { id: 10, titulo: 'Tokyo Ghoul', genero: 'Terror', precio: 10.99, imagen: '/covers/tokyo-ghoul.jpg' },
  { id: 4, titulo: 'Attack on Titan', genero: 'Fantasía', precio: 10.99, imagen: '/covers/attack-on-titan.jpg' },
]

const categorias = [
  {
    nombre: 'Shonen',
    descripcion: 'Acción, aventura y amigos dispuestos a todo.',
    productos: shonen,
    direccion: '',
  },
  {
    nombre: 'Seinen',
    descripcion: 'Historias adultas, oscuras y sin atajos.',
    productos: seinen,
    direccion: 'marquee-right',
  },
]

const todos = [...shonen, ...seinen]

const precio = (valor) => `${valor.toFixed(2)} €`

export default function Home() {
  const { session } = useOutletContext()
  const [carrito, setCarrito] = useState([])
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [movimiento, setMovimiento] = useState(true)

  const unidades = carrito.reduce((total, item) => total + item.cantidad, 0)
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

  const agregar = (producto) => {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id)
      if (existe) {
        return actual.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      }
      return [...actual, { ...producto, cantidad: 1 }]
    })
    setCarritoAbierto(true)
    document.getElementById('carrito')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const cambiarCantidad = (id, delta) => {
    setCarrito((actual) =>
      actual
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + delta } : item))
        .filter((item) => item.cantidad > 0)
    )
  }

  const eliminar = (id) => setCarrito((actual) => actual.filter((item) => item.id !== id))
  const vaciar = () => setCarrito([])

  const tarjetas = (lista) =>
    lista.map((producto) => (
      <article className="card manga-card" key={producto.id}>
        <div className="manga-cover">
          <img
            src={producto.imagen}
            alt={`Portada del tomo 1 de ${producto.titulo}`}
          />
        </div>
        <div className="card-body d-flex flex-column">
          <span className="badge">{producto.genero}</span>
          <h3 className="card-title h5 mt-2 mb-1">{producto.titulo}</h3>
          <p className="card-text fw-bold text-brand mb-3">{precio(producto.precio)}</p>
          <button
            type="button"
            className="btn btn-brand w-100 mt-auto"
            onClick={() => agregar(producto)}
          >
            Añadir al carrito
          </button>
        </div>
      </article>
    ))

  return (
    <>
      <section className="hero p-4 p-md-5 mb-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="hero-badge">Nueva temporada 2026</span>
            <h1 className="display-4 mt-3 mb-3">Tu próxima gran historia empieza aquí.</h1>
            <p className="lead text-muted mb-4">
              Mangas, cómics y ediciones coleccionistas seleccionados para los lectores de verdad.
            </p>
            <div className="d-flex gap-2 flex-wrap">
              <a className="btn btn-brand btn-lg" href="#catalogo">Ver catálogo</a>
              {!session && <Link className="btn btn-outline-brand btn-lg" to="/register">Crear cuenta</Link>}
            </div>
            {session && (
              <p className="mt-4 mb-0">Sesión iniciada como <strong>{session.user?.name}</strong>.</p>
            )}
          </div>
          <div className="col-lg-5">
            <div className="hero-art" aria-hidden="true">
              <div className="hero-book book-one"><span>One<br />Piece</span></div>
              <div className="hero-book book-two"><span>Naruto</span></div>
              <div className="hero-book book-three"><span>Dragon<br />Ball</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-4 mb-5 text-center">
        <div className="col-md-4">
          <div className="feature p-4 h-100">
            <div className="feature-icon mb-3">📦</div>
            <h2 className="h6 fw-bold mb-1">Envío rápido</h2>
            <p className="text-muted small mb-0">Tus lecturas llegan en 24–48 h.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature p-4 h-100">
            <div className="feature-icon mb-3">💎</div>
            <h2 className="h6 fw-bold mb-1">Selección curada</h2>
            <p className="text-muted small mb-0">Solo títulos que merecen la estantería.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature p-4 h-100">
            <div className="feature-icon mb-3">🔒</div>
            <h2 className="h6 fw-bold mb-1">Cuenta segura</h2>
            <p className="text-muted small mb-0">Acceso con la API de usuarios del backend.</p>
          </div>
        </div>
      </section>

      <section id="catalogo" className={movimiento ? '' : 'movimiento-pausado'}>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <p className="catalog-kicker mb-1">Catálogo</p>
            <h2 className="h2 fw-bold mb-1">Productos destacados</h2>
            <p className="text-muted mb-0">Una muestra de lo que encontrarás en la tienda.</p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-brand btn-sm"
              onClick={() => setMovimiento((activo) => !activo)}
              aria-pressed={!movimiento}
            >
              {movimiento ? 'Pausar movimiento' : 'Reanudar movimiento'}
            </button>
            <span className="catalog-count">{todos.length} títulos</span>
          </div>
        </div>

        <section className="cart" id="carrito">
          <button
            type="button"
            className="cart-bar"
            onClick={() => setCarritoAbierto((abierto) => !abierto)}
            aria-expanded={carritoAbierto}
            aria-controls="carrito-panel"
          >
            <span className="cart-bar-title">
              <span aria-hidden="true">🛒</span> Tu carrito
              <span className="cart-count">{unidades}</span>
            </span>
            <span className="cart-bar-side">
              <span className="cart-total">{precio(total)}</span>
              <span className="cart-action">{carritoAbierto ? 'Cerrar' : 'Abrir'}</span>
            </span>
          </button>

          {carritoAbierto && (
            <div className="cart-panel" id="carrito-panel">
              {carrito.length === 0 ? (
                <p className="cart-empty mb-0">
                  Tu carrito está vacío. Añade un manga para empezar.
                </p>
              ) : (
                <>
                  <ul className="cart-list list-unstyled mb-0">
                    {carrito.map((item) => (
                      <li className="cart-item" key={item.id}>
                        <img className="cart-thumb" src={item.imagen} alt="" />
                        <div className="cart-info">
                          <p className="cart-name">{item.titulo}</p>
                          <p className="cart-meta">{precio(item.precio)} / unidad</p>
                        </div>
                        <div className="cart-qty">
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, -1)}
                            disabled={item.cantidad === 1}
                            aria-label={`Quitar una unidad de ${item.titulo}`}
                          >
                            −
                          </button>
                          <span>{item.cantidad}</span>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, 1)}
                            aria-label={`Añadir una unidad de ${item.titulo}`}
                          >
                            +
                          </button>
                        </div>
                        <strong className="cart-line-total">{precio(item.precio * item.cantidad)}</strong>
                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => eliminar(item.id)}
                          aria-label={`Eliminar ${item.titulo} del carrito`}
                        >
                          Eliminar
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-footer">
                    <span>Total <strong>{precio(total)}</strong></span>
                    <button type="button" className="btn btn-outline-brand btn-sm" onClick={vaciar}>
                      Vaciar carrito
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </section>

        {categorias.map((categoria) => (
          <section
            className="manga-section"
            key={categoria.nombre}
            aria-labelledby={`titulo-${categoria.nombre}`}
          >
            <div className="manga-section-head">
              <div>
                <p className="catalog-kicker mb-1">{categoria.descripcion}</p>
                <h3 className="h3 fw-bold mb-0" id={`titulo-${categoria.nombre}`}>
                  {categoria.nombre}
                </h3>
              </div>
              <span className="catalog-count">{categoria.productos.length} títulos</span>
            </div>

            <div className="marquee">
              <div className={`marquee-track ${categoria.direccion}`}>
                <div className="marquee-group">{tarjetas(categoria.productos)}</div>
                <div className="marquee-group" aria-hidden="true" inert="">
                  {tarjetas(categoria.productos)}
                </div>
              </div>
            </div>
          </section>
        ))}
      </section>
    </>
  )
}
