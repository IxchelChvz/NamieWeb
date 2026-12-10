import { useState } from 'react'
import DishCard from './DishCard.jsx'
import Categorias from './Categorias.jsx'
import OpcionesModal from './OpcionesModal.jsx'
import { comida, infoCategorias, TOPPINGS } from '../data/menu.js'

// Lista de categorías sin repetir, en el orden en que aparecen en el menú.
// new Set(...) quita los repetidos y [... ] lo vuelve a convertir en lista.
const categorias = [...new Set(comida.map((item) => item.categoria))]

export default function MenuList({ onAdd }) {
  // Guardamos qué categoría está elegida. null = ninguna (se ve toda la carta).
  const [activa, setActiva] = useState(null)
  // Guardamos si se ha elegido o no un poke
  const [pokeElegido, setPokeElegido] = useState(null)
  // Guardamos el plato que tiene opciones (por ejemplo gyozas: vapor o fritas)
  const [platoConOpciones, setPlatoConOpciones] = useState(null)
  // Al pulsar +: si es poke abre los toppings, si tiene opciones abre las opciones,
  // y si no, lo añade directamente al carrito.
  function alAnadir(plato) {
    if (plato.esPoke) setPokeElegido(plato)
    else if (plato.opciones) setPlatoConOpciones(plato)
    else onAdd(plato)
  }
  // Si no hay categoría elegida, todos los platos. Si la hay, solo los de esa categoría.
  const platos = comida.filter((item) => !activa || item.categoria === activa)

  // Título y nota de la sección.
  // Sin categoría: 'Toda la carta' y sin nota. Si no hay info, usamos el nombre del botón.
  const titulo = activa ? (infoCategorias[activa]?.titulo ?? activa) : 'Toda la carta'
  const nota = activa ? infoCategorias[activa]?.nota : null

  return (
    <section className="mx-auto w-full max-w-6xl px-2">
      {/* 1) Barra de categorías: se queda pegada arriba al bajar (sticky) */}
      <div className="sticky top-[72px] z-[5] -mx-2 bg-namie-crema px-2 py-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {/* Botón "Todos": activo cuando no hay ninguna categoría elegida */}
          <Categorias
            categoria="Todos"
            activa={activa === null}
            onSelect={() => setActiva(null)}
          />
          {categorias.map((cat) => (
            <Categorias
              key={cat}
              categoria={cat}
              activa={cat === activa}
              onSelect={(c) => setActiva(activa === c ? null : c)}
            />
          ))}
        </div>
      </div>

      {/* 2) Título de la sección + nota gris */}
      <div className="mt-4 mb-4 flex flex-wrap items-baseline gap-3">
        <h2 className="text-3xl font-bold md:text-4xl">{titulo}</h2>
        {nota && <span className="text-sm text-gray-500">{nota}</span>}
      </div>

      {/* 3) Tarjetas de los platos de esa categoría */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {platos.map((item) => (
          <DishCard alAnadir={alAnadir} key={item.id} item={item} />
        ))}
      </div>
      {/* Poke: la misma ventana, pero eligiendo 3 toppings.
          El id lleva los toppings (ordenados) para que cada combinación sea una línea distinta en el carrito */}
      <OpcionesModal
        abierto={pokeElegido !== null}
        titulo={pokeElegido?.nombre ?? ''}
        subtitulo="Elige 3 toppings"
        precio={pokeElegido?.precio}
        opciones={TOPPINGS}
        max={3}
        onCerrar={() => setPokeElegido(null)}
        onConfirmar={(toppings) => {
          onAdd({ ...pokeElegido, toppings, id: pokeElegido.id + '-' + toppings.join('-') })
          setPokeElegido(null)
        }}
      />
      {/* Gyozas, nigiri (normal o flambeado) y cualquier plato con "opciones": eliges una.
          id distinto para cada opción: así "vapor" y "fritas" son dos líneas separadas en el carrito.
          Si la opción tiene un extra (flambeado +0,20), se suma al precio. */}
      <OpcionesModal
        abierto={platoConOpciones !== null}
        titulo={platoConOpciones?.nombre ?? ''}
        subtitulo="Elige una opción"
        precio={platoConOpciones?.precio}
        opciones={platoConOpciones?.opciones}
        extras={platoConOpciones?.extras}
        onCerrar={() => setPlatoConOpciones(null)}
        onConfirmar={([opcion]) => {
          const extra = platoConOpciones.extras?.[opcion] ?? 0
          // Math.round(... * 100) / 100 evita cosas raras como 4.1899999 al sumar decimales
          const precio = Math.round((platoConOpciones.precio + extra) * 100) / 100
          onAdd({ ...platoConOpciones, opcion, precio, id: platoConOpciones.id + '-' + opcion })
          setPlatoConOpciones(null)
        }}
      />
    </section>
  )
}
