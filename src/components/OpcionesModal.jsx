import { useState } from 'react'
import Modal from './Modal'

// Ventana para elegir opciones de un plato. Sirve para los dos casos:
// - Gyozas: max = 1  → eliges UNA opción (vapor o fritas).
// - Poke:   max = 3  → eliges EXACTAMENTE 3 toppings, con contador (n/3).
// Al confirmar, devuelve siempre una lista (array) con lo elegido, ordenada.
export default function OpcionesModal({ abierto, titulo, opciones = [], max = 1, onCerrar, onConfirmar }) {
    const [elegidas, setElegidas] = useState([])

    function alternar(o) {
        if (max === 1) {
            // Solo se puede una: la nueva sustituye a la anterior
            setElegidas([o])
        } else if (elegidas.includes(o)) {
            // Si ya estaba elegida, la quitamos
            setElegidas(elegidas.filter(x => x !== o))
        } else if (elegidas.length < max) {
            // Si aún caben más, la añadimos
            setElegidas([...elegidas, o])
        }
    }
    function confirmar() {
        onConfirmar([...elegidas].sort())
        setElegidas([])
    }
    function cerrar() {
        setElegidas([])
        onCerrar()
    }

    // Con varias opciones (poke) el título lleva el contador, por ejemplo "(2/3)"
    const tituloCompleto = max > 1 ? `${titulo} (${elegidas.length}/${max})` : titulo
    // Las opciones de una sola (vapor, fritas) salen con mayúscula inicial, como antes
    const mayuscula = max === 1 ? ' capitalize' : ''

    return (
        <Modal abierto={abierto} onCerrar={cerrar} titulo={tituloCompleto}>
            <div className="flex flex-wrap gap-2">
                {opciones.map(o => (
                    <button key={o} type="button" onClick={() => alternar(o)}
                        className={(elegidas.includes(o) ? 'bg-[#c8102e] text-white px-3 py-1 rounded-full' : 'border border-gray-500 px-3 py-1 rounded-full') + mayuscula}>
                        {o}
                    </button>
                ))}
            </div>
            {/* El botón solo funciona cuando has elegido justo las que tocan */}
            <button type="button" disabled={elegidas.length !== max} onClick={confirmar}
                className="bg-[#c8102e] text-white py-2 rounded-md disabled:opacity-50">
                Añadir al carrito
            </button>
        </Modal>
    )
}
