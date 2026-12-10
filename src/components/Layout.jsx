import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// Layout envuelve TODAS las páginas (Navbar arriba y la página dentro de <Outlet />).
// Por eso el carrito vive aquí: al cambiar de página, Layout no se borra
// y el carrito se queda igual.
export default function Layout() {
  // Lista de platos que hay en el carrito. Empieza vacía.
  // Cada plato guardado es el plato del menú + cuántos hay (cantidad).
  const [items, setItems] = useState(() => {
    const guardado = localStorage.getItem('carrito')
    return guardado ? JSON.parse(guardado) : []
  })
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items))
  }, [items])
  // Se llama al pulsar el + de un plato.
  function agregar(plato) {
    setItems((anteriores) => {
      // ¿Este plato ya está en el carrito?
      const yaEsta = anteriores.find((i) => i.id === plato.id)
      if (yaEsta) {
        // Sí: le sumamos 1 a su cantidad y dejamos los demás igual.
        return anteriores.map((i) =>
          i.id === plato.id ? { ...i, cantidad: i.cantidad + 1 } : i
        )
      }
      // No: lo añadimos al final con cantidad 1.
      return [...anteriores, { ...plato, cantidad: 1 }]
    })
  }
  //Sirve para que la pagina inicie arriba del todo
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  // Se llama al pulsar el − en el carrito.
  function restar(id) {
    setItems((anteriores) =>
      anteriores
        // Al plato pulsado le quitamos 1.
        .map((i) => (i.id === id ? { ...i, cantidad: i.cantidad - 1 } : i))
        // Si se queda en 0, lo sacamos del carrito.
        .filter((i) => i.cantidad > 0)
    )
  }

  // Se llama al pulsar la ✕ en el carrito: quita el plato entero, tenga la cantidad que tenga.
  function eliminar(id) {
    setItems((anteriores) => anteriores.filter((i) => i.id !== id))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
          {/* context = lo que le pasamos a las páginas. Pedido.jsx lo recoge con useOutletContext() */}
          <Outlet context={{ items, agregar, restar, eliminar }} />
      </main>
      <Footer />
    </div>
  )
}
