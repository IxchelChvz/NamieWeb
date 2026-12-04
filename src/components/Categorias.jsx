// Un solo botón de categoría.
// - categoria: el texto del botón (ej. 'Entrantes')
// - activa: true si es la categoría que está elegida ahora
// - onSelect: función que se llama al pulsar el botón
export default function Categorias({ categoria, activa, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(categoria)}
      className={`whitespace-nowrap rounded-md border px-4 py-2 text-sm transition-colors ${
        activa
          ? 'border-namie-rojo bg-namie-rojo font-semibold text-white'
          : 'border-black/10 bg-white text-namie-negro hover:border-namie-rojo'
      }`}
    >
      {categoria}
    </button>
  )
}
