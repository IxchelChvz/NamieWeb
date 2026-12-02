import { NavLink } from "react-router-dom";

const estilo = ({ isActive }) => 
    isActive ? "bg-namie-rojo text-marca px-3 py-2 rounded-md text-sm font-medium" : "bg-namie-crema text-crema hover:bg-namie-rojo-claro px-3 py-2 rounded-md text-sm font-medium ";

export default function Navbar() {
    return ( 
    <nav className="sticky top-0 z-10 flex gap-2 overflow-x-auto bg-namie-negro border-b border-stone-200 px-4 py-3">
        <NavLink end to="/" className={estilo}>
            Inicio
        </NavLink>
        <NavLink to="/menu" className={estilo}>
            Menú
        </NavLink>
    </nav>
    )

}