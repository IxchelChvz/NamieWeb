import { NavLink } from "react-router-dom";
import logo from '../assets/Namie-Sushi.jpg'

/* const estilo = ({ isActive }) =>
    isActive
        ? "bg-namie-rojo text-white px-4 py-2 rounded-md text-sm font-semibold"
        : "text-white hover:bg-white/10 px-4 py-2 rounded-md text-sm font-medium"; */

export default function Navbar() {
    return (
    <nav className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-namie-negro px-6 py-3">
        <NavLink to="/" className="font-titulo text-2xl font-bold tracking-wide text-white flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src={logo} className="w-full h-full object-cover scale-150"/>
            </div>
            <div className="flex flex-col leading-tight whitespace-nowrap">
                <span>NAMIE <span className="text-namie-rojo-claro">SUSHI</span></span>
                <span className="text-[9px] tracking-widest text-gray-300 font-sans uppercase">Take Away & Delivery</span>
            </div>
        </NavLink>
        
        <div className="flex gap-3 overflow-x-auto">
            <NavLink end to="/" className="text-namie-crema  hover:text-namie-rojo-claro">
                Inicio
            </NavLink>
            <NavLink to="/menu" className="text-namie-crema hover:text-namie-rojo-claro">
                Carta
            </NavLink>
        </div>
    </nav>
    )
}
