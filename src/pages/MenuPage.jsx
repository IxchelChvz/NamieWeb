import { NavLink } from 'react-router-dom'

const comida = [
    { id: 1, nombre: 'Hamburguesa', precio: 5.99 }
]
export default function MenuPage() {
    return (
        <ul>
            {comida.map((item) => (
                <li key={item.id}>
                    <NavLink to={`/menu/${item.id}`}>
                        {item.nombre} - ${item.precio}
                    </NavLink>
                </li>
            ))}
        </ul>
    )
}