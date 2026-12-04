import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import DishCard from '../components/DishCard.jsx'
import Categorias from '../components/Categorias.jsx'
import { comida, infoCategorias } from '../data/menu.js'

// Lista de categorías sin repetir, en el orden en que aparecen en el menú.
// new Set(...) quita los repetidos y [... ] lo vuelve a convertir en lista.
const categorias = [...new Set(comida.map((item) => item.categoria))]

export default function MenuList() {
  // Guardamos qué categoría está elegida. null = ninguna (se ve toda la carta).
  const [activa, setActiva] = useState(null)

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
          <DishCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
