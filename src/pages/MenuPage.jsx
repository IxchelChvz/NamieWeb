import Pedido from '../components/Pedido.jsx'

// Página /menu: la misma carta con carrito que en el inicio, pero sin la portada negra.
export default function MenuPage() {
  return (
    <div className="pt-4">
      <Pedido />
    </div>
  )
}
