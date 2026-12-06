import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import MenuList from './MenuList.jsx'
import Carrito from './Carrito.jsx'
import { euros } from '../utils/euros.js'

// La carta con el carrito al lado.
// La usan la página de inicio y la página /menu, sin copiar el código dos veces.
export default function Pedido() {
  // El carrito y sus funciones vienen de Layout (así es el mismo en todas las páginas).
  const { items, agregar, restar, eliminar } = useOutletContext()

  // Solo para móvil: ¿el carrito está abierto a pantalla completa?
  const [abierto, setAbierto] = useState(false)

  // Números que enseña la barra de abajo
  const totalProductos = items.reduce((t, i) => t + i.cantidad, 0)
  const total = items.reduce((t, i) => t + i.precio * i.cantidad, 0)

  // Mientras el carrito está abierto, la carta de detrás no se mueve al deslizar el dedo.
  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [abierto])

  // Platos + carrito: en pantalla grande (lg) uno al lado del otro.
  // En móvil el carrito está escondido y se abre con la barra de abajo.
  // pb-24: hueco abajo para que la barra no tape los últimos platos (en lg no hace falta).
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col pb-24 lg:flex-row lg:items-start lg:gap-6 lg:pb-0">
      <div className="min-w-0 flex-1">
        <MenuList onAdd={agregar}/>
      </div>
      <Carrito
        items={items}
        onAdd={agregar}
        onRestar={restar}
        onEliminar={eliminar}
        abierto={abierto}
        onCerrar={() => setAbierto(false)}
      />

      {/* Fondo oscuro detrás del carrito abierto (solo móvil). Si lo tocas, el carrito se cierra. */}
      {abierto && (
        <div onClick={() => setAbierto(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
      )}

      {/* Barra fija abajo, SOLO en móvil (lg:hidden), solo si hay algo en el carrito
          y solo si el carrito está cerrado */}
      {items.length > 0 && !abierto && (
        <div className="fixed inset-x-0 bottom-0 z-40 p-3 lg:hidden">
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="flex w-full items-center justify-between rounded-md bg-namie-negro px-4 py-3 text-white shadow-lg"
          >
            <span className="flex items-center gap-3 font-semibold">
              {/* Círculo rojo con el número de platos */}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-namie-rojo text-sm font-bold">
                {totalProductos}
              </span>
              Ver mi pedido
            </span>
            <span className="font-bold">{euros(total)}</span>
          </button>
        </div>
      )}
    </div>
  )
}
