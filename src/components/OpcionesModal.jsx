import { useState } from 'react'
import { IoCheckmark } from 'react-icons/io5'
import Modal from './Modal'
import { euros } from '../utils/euros.js'

// Ventana para elegir opciones de un plato. Sirve para los dos casos:
// - Gyozas, nigiri...: max = 1  → eliges UNA opción (vapor o fritas).
// - Poke:              max = 3  → eliges EXACTAMENTE 3 toppings, con contador (2/3).
// Al confirmar, devuelve siempre una lista (array) con lo elegido, ordenada.
// - titulo: nombre del plato. subtitulo: la instrucción ("Elige una opción").
// - precio (opcional): precio base del plato, para enseñar el total en el botón.
// - extras (opcional): lo que suma cada opción, por ejemplo { flambeado: 0.20 } → "+0,20 €".
export default function OpcionesModal({ abierto, titulo, subtitulo, precio, opciones = [], extras = {}, max = 1, onCerrar, onConfirmar }) {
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

    const listo = elegidas.length === max
    // Muchas opciones (los 11 toppings del poke): ventana ancha y 3 columnas a partir de 460 px de ancho,
    // así cabe todo sin tener que bajar con el scroll
    const muchas = opciones.length > 6
    const faltan = max - elegidas.length
    // Con varias opciones (poke), cuando ya tienes las 3 el resto se ven apagadas
    const lleno = max > 1 && listo

    // Total = precio del plato + los extras de lo elegido (por ejemplo flambeado +0,20)
    const sumaExtras = elegidas.reduce((suma, o) => suma + (extras?.[o] ?? 0), 0)
    const total = precio != null ? Math.round((precio + sumaExtras) * 100) / 100 : null

    // Texto del botón grande: si falta algo, dice qué falta; si no, "Añadir · 9,99 €"
    let textoBoton
    if (listo) textoBoton = total != null ? `Añadir · ${euros(total)}` : 'Añadir al carrito'
    else if (max === 1) textoBoton = 'Elige una opción'
    else textoBoton = `Elige ${faltan} más`

    // El botón grande va en el "pie" del modal: se queda fijo abajo aunque haya que bajar por las opciones.
    // Solo funciona cuando has elegido justo las que tocan.
    const botonAnadir = (
        <button
            type="button"
            disabled={!listo}
            onClick={confirmar}
            className="w-full rounded-xl bg-namie-rojo py-3 [@media(max-height:560px)]:py-2.5 font-titulo text-lg uppercase tracking-wide text-white transition hover:bg-[#a50d26] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-namie-rojo-claro disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-neutral-400 disabled:active:scale-100"
        >
            {textoBoton}
        </button>
    )

    return (
        <Modal abierto={abierto} onCerrar={cerrar} titulo={titulo} subtitulo={subtitulo} pie={botonAnadir} ancha={muchas}>
            {/* Contador del poke: "2/3 elegidos" */}
            {max > 1 && (
                <div className="flex items-center gap-2 text-sm" aria-live="polite">
                    <span className={'rounded-full px-2.5 py-0.5 font-semibold ' + (listo ? 'bg-namie-rojo text-white' : 'bg-white/10 text-neutral-300')}>
                        {elegidas.length}/{max}
                    </span>
                    <span className="text-neutral-400">elegidos</span>
                </div>
            )}

            {/* Las opciones: tarjetas grandes, fáciles de tocar con el dedo */}
            <div className={'grid gap-2.5 ' + (muchas ? 'grid-cols-2 min-[460px]:grid-cols-3' : 'grid-cols-2')}>
                {opciones.map(o => {
                    const elegida = elegidas.includes(o)
                    const apagada = lleno && !elegida
                    return (
                        <button
                            key={o}
                            type="button"
                            onClick={() => alternar(o)}
                            aria-pressed={elegida}
                            disabled={apagada}
                            className={
                                'flex min-h-12 items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2 text-left transition [@media(max-height:560px)]:min-h-11 [@media(max-height:560px)]:py-1.5 ' +
                                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-namie-rojo-claro ' +
                                (elegida
                                    ? 'border-namie-rojo bg-namie-rojo/15 text-white'
                                    : 'border-white/15 bg-white/5 text-neutral-200 hover:border-white/40 hover:bg-white/10') +
                                (apagada ? ' cursor-not-allowed opacity-40 hover:border-white/15 hover:bg-white/5' : '')
                            }
                        >
                            <span className="flex flex-col">
                                {/* Primera letra en mayúscula: "vapor" → "Vapor" */}
                                <span className="font-medium first-letter:uppercase">{o}</span>
                                {extras?.[o] > 0 && <span className="text-xs text-namie-rojo-claro">+{euros(extras[o])}</span>}
                            </span>
                            {/* Circulito: vacío si no está elegida, rojo con ✓ si lo está */}
                            <span
                                aria-hidden="true"
                                className={
                                    'flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition ' +
                                    (elegida ? 'border-namie-rojo bg-namie-rojo text-white' : 'border-white/30')
                                }
                            >
                                {elegida && <IoCheckmark size={13} />}
                            </span>
                        </button>
                    )
                })}
            </div>
        </Modal>
    )
}
