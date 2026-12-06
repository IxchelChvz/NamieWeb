export default function DishCard({ item, onAdd }) {
  // Solo decimos "Sin gluten" si conocemos los alérgenos del plato.
  // alergenos: null = todavía no los sabemos, así que no ponemos la etiqueta.
  const sinGluten = Array.isArray(item.alergenos) && !item.alergenos.includes('gluten')

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm">
        <div
            className="flex h-40 items-center justify-center bg-namie-crema bg-cover bg-center text-sm text-gray-400"
            style={item.imagen ? { backgroundImage: `url(${item.imagen})` } : undefined}
        >
            {!item.imagen && 'Foto del plato'}
        </div>

        <div className="flex flex-col gap-1 p-4">
            <h3 className="text-lg font-bold">{item.nombre}</h3>
                {item.unidades && (
                    <p className="text-xs text-gray-400">{item.unidades} {item.unidades === 1 ? 'unidad' : 'unidades'}</p>
                )}
                {item.ingredientes && (
                    <p className="text-sm text-gray-500">{item.ingredientes.join(', ')}</p>
                )}
                {sinGluten && (
                <span className="w-fit rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-700">
                    Sin gluten
                </span>
            )}
        </div>

        <div className="mt-auto flex items-center justify-between p-4 pt-0">
            <span className="text-xl font-bold text-namie-rojo">
                {item.precio.toFixed(2)} €
            </span>
            <button type="button" onClick={() => onAdd(item)} className="h-11 w-11 rounded-lg bg-namie-rojo text-2xl text-white hover:opacity-90">
                +
            </button>
        </div>
    </div>
  )
}