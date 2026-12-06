// Convierte un número en precio con coma: 23 -> "23,00 €"
// Está en su propio archivo porque lo usan Carrito.jsx y Pedido.jsx.
export const euros = (n) => n.toFixed(2).replace('.', ',') + ' €'
