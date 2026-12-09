import { useState } from 'react'
import { euros } from '../utils/euros.js'

// Clases de los botones − y + (las dos iguales, así no las repetimos)
const botonCantidad = 'flex h-8 w-8 items-center justify-center rounded-md border border-neutral-600 text-lg text-white hover:border-white'

export default function Carrito({ items, onAdd, onRestar, onEliminar, abierto, onCerrar }) {
    const [entrega, setEntrega] = useState('recogida')
    const totalProductos = items.reduce((t, i) => t + i.cantidad, 0)
    const subtotal = items.reduce((t, i) => t + i.precio * i.cantidad, 0)
    // De momento el envío no suma nada. Cuando sepas cuánto cuesta, se añade aquí.
    const total = subtotal

    // En móvil: si está abierto ocupa casi toda la pantalla, dejando un margen alrededor (inset-5),
    // y si no, está escondido (hidden).
    // En ordenador (lg:...) siempre se ve como panel al lado de la carta, como antes.
    const movil = abierto ? 'fixed inset-5 z-50 flex' : 'hidden'

    return (
        <div className={`${movil} bg-namie-negro text-namie-crema p-5 rounded-lg flex-col gap-4 lg:flex lg:sticky lg:inset-auto lg:top-[88px] lg:z-auto lg:my-5 lg:w-90 lg:shrink-0 lg:max-h-[calc(100vh-104px)]`}>
            {/* 0) Botón para volver a la carta: solo en móvil */}
            <button
                type="button"
                onClick={onCerrar}
                className="self-start text-sm text-gray-300 hover:text-white lg:hidden"
            >
                ← Volver a la carta
            </button>

            {/* 1) Título + número de productos */}
            <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-bold">Tu pedido</h3>
                <p className="text-sm text-gray-400">{totalProductos} productos</p>
            </div>

            {/* 2) Recogida / A domicilio */}
            <div className="grid grid-cols-2 gap-1 rounded-md bg-neutral-900 p-1 text-sm font-medium">
                <button type="button" onClick={() => setEntrega('recogida')} className={`rounded-sm py-2 ${entrega === 'recogida' ? 'bg-white text-namie-negro' : 'text-white'}`}>Recogida</button>
                <button type="button" onClick={() => setEntrega('domicilio')} className={`rounded-sm py-2 ${entrega === 'domicilio' ? 'bg-white text-namie-negro' : 'text-white'}`}>A domicilio</button>
            </div>

            {/* 3) Lista de platos: ocupa el hueco que sobre (flex-1) y, si son muchos,
                solo esta parte tiene barra para bajar. Así el botón de pagar siempre se ve. */}
            <div className="scroll-carrito flex min-h-0 flex-1 flex-col overflow-y-auto pr-1">
                {items.length === 0 && (
                    <p className="py-4 text-sm text-gray-400">Tu carrito está vacío</p>
                )}
                {items.map(i => (
                    <div className="flex items-center justify-between gap-3 border-b border-neutral-800 py-3" key={i.id}>
                        <div className="min-w-0">
                            <p className="font-bold">{i.nombre}</p>
                            {/* Solo sale si el plato tiene toppings (poke) u opción (gyozas) */}
                            {i.toppings && <p className="text-xs">({i.toppings.join(', ')})</p>}
                            {i.opcion && <p className="text-xs">({i.opcion})</p>}
                            <p className="text-xs text-gray-400">{euros(i.precio)} / ración</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => onRestar(i.id)} className={botonCantidad}>−</button>
                                <span className="w-5 text-center">{i.cantidad}</span>
                                <button type="button" onClick={() => onAdd(i)} className={botonCantidad}>+</button>
                            </div>
                            <p className="w-16 text-right font-bold">{euros(i.precio * i.cantidad)}</p>
                            {/* Botón para quitar el plato entero */}
                            <button
                                type="button"
                                onClick={() => onEliminar(i.id)}
                                aria-label="Eliminar"
                                title="Eliminar"
                                className="text-gray-500 hover:text-namie-rojo-claro"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* 4) Subtotal y entrega */}
            <div className="flex flex-col gap-1 text-sm text-gray-300">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{euros(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span>{entrega === 'recogida' ? 'Recogida en el local' : 'Envío a domicilio'}</span>
                    <span>{entrega === 'recogida' ? 'Gratis' : 'Por confirmar'}</span>
                </div>
            </div>

            {/* 5) Total */}
            <div className="flex items-baseline justify-between border-t border-neutral-800 pt-3">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-namie-rojo-claro">{euros(total)}</span>
            </div>

            {/* 6) Botón de pagar (gris y sin funcionar si el carrito está vacío) */}
            <button
                type="button"
                disabled={items.length === 0}
                className="rounded-md bg-namie-rojo py-3 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
                Ir a pagar · {euros(total)}
            </button>
            <p className="text-center text-xs text-gray-400">Pago seguro con tarjeta</p>
        </div>
    )
}
