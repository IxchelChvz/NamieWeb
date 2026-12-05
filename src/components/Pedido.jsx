import { useOutletContext } from 'react-router-dom'
import MenuList from './MenuList.jsx'
import Carrito from './Carrito.jsx'

// La carta con el carrito al lado.
// La usan la página de inicio y la página /menu, sin copiar el código dos veces.
export default function Pedido() {
  // El carrito y sus funciones vienen de Layout (así es el mismo en todas las páginas).
  const { items, agregar, restar, eliminar } = useOutletContext()

  // Platos + carrito: en móvil uno debajo del otro, en pantalla grande (lg) uno al lado del otro
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col lg:flex-row lg:items-start lg:gap-6">
      <div className="min-w-0 flex-1">
        <MenuList onAdd={agregar}/>
      </div>
      <Carrito items={items} onAdd={agregar} onRestar={restar} onEliminar={eliminar} />
    </div>
  )
}
