import { useState } from 'react'
import { euros } from '../utils/euros.js'

// Tarjeta de un plato.
// En móvil: horizontal (foto pequeña a la izquierda, texto a la derecha).
// Desde sm (tablet/ordenador): vertical, como antes (foto arriba, texto debajo).
export default function DishCard({ item, alAnadir }) {
  // ¿Está abierta la foto en grande?
  const [verFoto, setVerFoto] = useState(false)

  // Solo decimos "Sin gluten" si conocemos los alérgenos del plato.
  // alergenos: null = todavía no los sabemos, así que no ponemos la etiqueta.
  const sinGluten = Array.isArray(item.alergenos) && !item.alergenos.includes('gluten')

  // Platos que solo se venden un día (pintxo pote: solo jueves). getDay(): 0 = domingo ... 4 = jueves
  const noDisponible = item.soloJueves && new Date().getDay() !== 4

  // Etiquetas pequeñas del plato. Las guardamos en una variable porque
  // en móvil van al lado del precio y en ordenador debajo del texto.
  // Para que salga "Picante", pon picante: true en el plato dentro de menu.js.
  const etiquetas = (
    <>
      {item.soloJueves && (
        <span className="w-fit rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Solo jueves</span>
      )}
      {item.picante && (
        <span className="w-fit rounded-md bg-red-100 px-2 py-0.5 text-xs text-namie-rojo">Picante</span>
      )}
      {sinGluten && (
        <span className="w-fit rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-700">Sin gluten</span>
      )}
    </>
  )

  return (
    
    <div className="flex flex-row gap-3 overflow-hidden rounded-xl border border-black/5 bg-white p-3 shadow-sm sm:flex-col sm:gap-0 sm:p-0">
        {/* 1) Foto: es un botón para poder abrirla en grande */}
        <button
            type="button"
            onClick={() => item.imagen && setVerFoto(true)}
            aria-label={`Ver foto de ${item.nombre}`}
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-namie-crema bg-cover bg-center text-xs text-gray-400 sm:h-40 sm:w-full sm:rounded-none"
            style={item.imagen ? { backgroundImage: `url(${item.imagen})` } : undefined}
        >
            {!item.imagen && 'Foto del plato'}
        </button>

        {/* 2) Todo lo de la derecha (móvil) o de abajo (ordenador) */}
        <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-col gap-1 sm:p-4">
                <h3 className="text-lg leading-tight font-bold">{item.nombre}</h3>
                {item.unidades && (
                    <p className="text-xs text-gray-400">{item.unidades} {item.unidades === 1 ? 'unidad' : 'unidades'}</p>
                )}
                {item.ingredientes && (
                    <p className="text-sm text-gray-500">{item.ingredientes.join(', ')}</p>
                )}
                <div className="hidden flex-wrap gap-1 sm:flex">{etiquetas}</div>
                {/* Etiquetas aquí SOLO desde sm (ordenador) */}
                <div className="flex gap-1 sm:hidden">{etiquetas}</div>
            </div>

            {/* 3) Precio (+ etiquetas en móvil) y botón + */}
                    {/* Etiquetas aquí SOLO en móvil */}
            <div className="mt-auto flex items-end justify-between gap-2 pt-2 sm:items-center sm:p-4 sm:pt-0">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xl font-bold text-namie-rojo">{euros(item.precio)}</span>
                </div>
                <button type="button" onClick={() => alAnadir(item)} disabled={noDisponible}
                    title={noDisponible ? 'Solo se puede pedir los jueves' : undefined}
                    className="h-11 w-11 shrink-0 rounded-lg bg-namie-rojo text-2xl text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30">
                    +
                </button>
            </div>
        </div>

        {/* 4) Visor: la foto en grande con fondo oscuro.
            Se cierra tocando el fondo o la ✕. */}
        {verFoto && (
            <div
                onClick={() => setVerFoto(false)}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/80 p-5"
            >
                <button
                    type="button"
                    onClick={() => setVerFoto(false)}
                    aria-label="Cerrar"
                    className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
                >
                    ✕
                </button>
                {/* stopPropagation: si tocas la foto, NO se cierra (solo se cierra tocando fuera) */}
                <img
                    src={item.imagen}
                    alt={item.nombre}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-[75vh] max-w-full rounded-lg object-contain"
                />
                <p className="font-titulo text-xl text-white uppercase">{item.nombre}</p>
            </div>
        )}
    </div>
  )
}
