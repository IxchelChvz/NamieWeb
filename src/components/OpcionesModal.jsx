import { useState } from 'react'
import Modal from './Modal'
import { euros } from '../utils/euros.js'

// Ventana para elegir opciones de un plato. Sirve para los dos casos:
// - Gyozas: max = 1  → eliges UNA opción (vapor o fritas).
// - Poke:   max = 3  → eliges EXACTAMENTE 3 toppings, con contador (n/3).
// Al confirmar, devuelve siempre una lista (array) con lo elegido, ordenada.
// extras (opcional): lo que suma cada opción, por ejemplo { flambeado: 0.20 } → el botón pone "flambeado +0,20 €".
export default function OpcionesModal({ abierto, titulo, opciones = [], extras = {}, max = 1, onCerrar, onConfirmar }) {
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
    // Las opciones de una sola (vapor, fritas) salen con mayúscula inicial (solo la primera letra)
    const mayuscula = max === 1 ? ' first-letter:uppercase' : ''

    return (
        <Modal abierto={abierto} onCerrar={cerrar} titulo={tituloCompleto}>
            <div className="flex flex-wrap gap-2">
                {opciones.map(o => (
                    <button key={o} type="button" onClick={() => alternar(o)}
                        className={(elegidas.includes(o) ? 'bg-namie-rojo text-white px-3 py-1 rounded-full' : 'border border-gray-500 px-3 py-1 rounded-full') + mayuscula}>
                        {o}
                        {extras?.[o] > 0 && <span className="ml-1 text-xs opacity-80">+{euros(extras[o])}</span>}
                    </button>
                ))}
            </div>
            {/* El botón solo funciona cuando has elegido justo las que tocan */}
            <button type="button" disabled={elegidas.length !== max} onClick={confirmar}
                className="bg-namie-rojo text-white py-2 rounded-md disabled:opacity-50">
                Añadir al carrito
            </button>
        </Modal>
    )
}
