import {useEffect} from 'react'
export default function Modal({abierto, onCerrar, titulo, children}) {
    useEffect(() => {
        if (!abierto) return
        function alTeclear(e) {
            if (e.key === 'Escape') onCerrar()
        }
        document.addEventListener('keydown', alTeclear)
        return () => document.removeEventListener('keydown', alTeclear)
        }, [abierto, onCerrar])

    useEffect(() => {
        if (!abierto) return
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = ''
        }
        }, [abierto])
    if (!abierto) return null
    return (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center" onClick={onCerrar}>
            <div
                role="dialog"
                onClick={e => e.stopPropagation()} 
                className="bg-namie-negro text-namie-crema p-5 rounded-lg max-w-md w-full flex flex-col gap-4">
                    <div className="flex justify-between">
                        <p>{titulo}</p>
                        <button
                        aria-label="Cerrar"
                        type="button"
                        onClick={onCerrar}
                        className="text-sm text-gray-300 hover:text-white"
                        >
                            X
                        </button>

                    </div>
                {children}
            </div>
        </div>
    )
}