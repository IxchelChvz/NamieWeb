import { useEffect, useId, useRef } from 'react'
import { IoClose } from 'react-icons/io5'

// Ventana (modal) reutilizable.
// - titulo: texto grande arriba (por ejemplo el nombre del plato).
// - subtitulo (opcional): texto pequeño gris debajo (por ejemplo "Elige una opción").
// - ancha (opcional): true = ventana más ancha (para cuando hay muchas opciones, así no hace falta bajar).
// - pie (opcional): lo que va fijo abajo (por ejemplo el botón "Añadir").
//   Solo se desplaza (scroll) la parte del medio; título y pie se quedan siempre a la vista.
// - La ventana nunca es más alta que la pantalla (100dvh = alto visible real, también en móvil).
//   En pantallas bajitas (menos de 560 px de alto) todo se hace un poco más compacto.
// - Se cierra con la X, con la tecla Esc o pulsando fuera (en el fondo oscuro).
// - Sale centrada, con un margen alrededor, para que se vea entera (también en móvil).
export default function Modal({ abierto, onCerrar, titulo, subtitulo, pie, ancha = false, children }) {
    // useId crea un id único para conectar el título con la ventana (para lectores de pantalla)
    const idTitulo = useId()
    const ventanaRef = useRef(null)

    // Teclado: Esc cierra. Tab se queda "atrapado" dentro de la ventana
    // (si no, el foco se iría a los botones de la carta que hay detrás).
    useEffect(() => {
        if (!abierto) return
        function alTeclear(e) {
            if (e.key === 'Escape') onCerrar()
            if (e.key !== 'Tab' || !ventanaRef.current) return
            const enfocables = ventanaRef.current.querySelectorAll('button:not([disabled])')
            if (enfocables.length === 0) return
            const primero = enfocables[0]
            const ultimo = enfocables[enfocables.length - 1]
            if (e.shiftKey && document.activeElement === primero) {
                e.preventDefault()
                ultimo.focus()
            } else if (!e.shiftKey && document.activeElement === ultimo) {
                e.preventDefault()
                primero.focus()
            }
        }
        document.addEventListener('keydown', alTeclear)
        return () => document.removeEventListener('keydown', alTeclear)
    }, [abierto, onCerrar])

    // Al abrir: la página de detrás no se mueve y el foco va a la ventana.
    // Al cerrar: el foco vuelve al botón "+" que la abrió.
    useEffect(() => {
        if (!abierto) return
        const anterior = document.activeElement
        document.body.style.overflow = 'hidden'
        ventanaRef.current?.focus()
        return () => {
            document.body.style.overflow = ''
            anterior?.focus?.()
        }
    }, [abierto])

    if (!abierto) return null
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm animate-fondo-entrada sm:p-4 motion-reduce:animate-none"
            onClick={onCerrar}
        >
            <div
                ref={ventanaRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={idTitulo}
                tabIndex={-1}
                onClick={e => e.stopPropagation()}
                className={(ancha ? 'max-w-2xl' : 'max-w-md') + " flex max-h-[calc(100dvh-1.5rem)] w-full flex-col gap-4 rounded-2xl border border-white/10 bg-namie-negro p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-namie-crema sm:max-h-[calc(100dvh-2rem)] [@media(max-height:560px)]:gap-3 [@media(max-height:560px)]:p-4 shadow-2xl shadow-black/50 outline-none animate-modal-entrada sm:p-5 motion-reduce:animate-none"}
            >
                {/* Cabecera: título + subtítulo a la izquierda, X a la derecha */}
                <div className="flex shrink-0 items-start justify-between gap-4">
                    <div>
                        <h2 id={idTitulo} className="text-2xl leading-tight tracking-wide [@media(max-height:560px)]:text-xl">
                            {titulo}
                        </h2>
                        {subtitulo && <p className="mt-1 text-sm text-neutral-400">{subtitulo}</p>}
                    </div>
                    <button
                        aria-label="Cerrar"
                        type="button"
                        onClick={onCerrar}
                        className="-mr-1 -mt-1 shrink-0 rounded-full p-2 text-neutral-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-namie-rojo-claro"
                    >
                        <IoClose size={22} />
                    </button>
                </div>
                {/* Parte del medio: si no cabe, se desplaza con la misma barra que el carrito.
                    min-h-0 hace falta para que flex deje encogerla y aparezca el scroll. */}
                <div className="scroll-carrito -mr-2 flex min-h-0 flex-col gap-4 overflow-y-auto pr-2">
                    {children}
                </div>
                {pie && <div className="shrink-0">{pie}</div>}
            </div>
        </div>
    )
}
