import { NavLink } from "react-router-dom";

const estilo = ({ isActive }) => 
    isActive ? "bg-crema text-marca px-3 py-2 rounded-md text-sm font-medium" : "text-crema hover:bg-white/20 px-3 py-2 rounded-md text-sm font-medium";

export default function Navbar() {
    return ( 
    <nav className="bg-marca">
        <NavLink end to="/" className={estilo}>
            Inicio
        </NavLink>
        <NavLink to="/menu" className={estilo}>
            Menú
        </NavLink>
    </nav>
    )

}