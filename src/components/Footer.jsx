import { NavLink } from "react-router-dom";
import { BsInstagram, BsTiktok } from 'react-icons/bs';

import logo from '../assets/Namie-Sushi.jpg'
export default function Footer() {
    return (
        <>
           <footer className="bg-namie-negro text-gray-300 mt-12">
                <div className="mx-auto max-w-6xl px-6 py-10 grid gap-8 sm:grid-cols-1 lg:grid-cols-4">
                    {/* Zona logo y frase */}
                    <div className="space-y-3">
                        <div className="font-titulo font-bold tracking-wide text-white flex items-center gap-3">
                            <NavLink to="/" className="font-titulo text-2xl font-bold tracking-wide text-white flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full overflow-hidden">
                                    <img src={logo} className="w-full h-full object-cover scale-150" />
                                </div>
                            </NavLink>
                            <div className="flex flex-col leading-tight whitespace-nowrap">
                                <span>NAMIE <span className="text-namie-rojo-claro">SUSHI</span></span>
                                <span className="text-[9px] tracking-widest text-gray-300 font-sans uppercase">Take Away & Delivery</span>
                                <p className="text-sm">Sushi para llevar y a domicilio</p>
                            </div>
                        </div>
                    </div>
                    {/* Zona de contacto */}
                    <div className="space-y-2 text-sm lg:border-l lg:border-white/10 lg:pl-8 border-t border-white/10 pt-6 lg:border-t-0">
                        <h3 className="font-titulo text-white tracking-wide uppercase">Contacto</h3>
                        <p>Número telefónico:</p>
                        <a href="tel:+34697883991"  className="block hover:text-white">
                            +34697883991
                        </a>
                        <p>Email de contacto:</p>
                        <a href="mailto:namiesushigeltoki@gmail.com" className="block hover:text-white">namiesushigeltoki@gmail.com</a>
                        <div>
                            <span>Siguenos en:</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <a href="https://www.instagram.com/namiesushi" target="_blank" rel="noopener noreferrer" aria-label="Instagram"> <BsInstagram className="text-namie-rojo-claro hover:text-white transition text-3xl mt-2"/></a>
                            <a href="https://www.tiktok.com/@namiesushigeltoki" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><BsTiktok className="text-namie-rojo-claro hover:text-white transition text-3xl mt-2"/></a>
                        </div>
                    </div>
                    {/* Zona de horarios */}
                    <div className="text-sm lg:border-l lg:border-white/10 lg:pl-8 border-t border-white/10 pt-6 lg:border-t-0">
                        <h3 className="font-titulo text-white tracking-wide uppercase mb-2">Horario</h3>
                        {/* Tabla de 2 columnas: el día a la izquierda (ancho fijo) y las horas a la derecha.
                            Cada turno va en su propia línea y no se parte (whitespace-nowrap). */}
                        <dl className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-2">
                            <dt className="text-white">Lunes</dt>
                            <dd className="whitespace-nowrap">14:30 – 16:30<br />19:00 – 21:40</dd>
                            <dt className="text-white">Martes</dt>
                            <dd className="text-namie-rojo-claro">Cerrado</dd>
                            <dt className="text-white">Miér. a Dom.</dt>
                            <dd className="whitespace-nowrap">14:30 – 16:30<br />19:00 – 21:40</dd>
                        </dl>
                    </div>
                    {/* Zona de mapa */}
                    <div className="text-sm lg:border-l lg:border-white/10 lg:pl-8 border-t border-white/10 pt-6 lg:border-t-0">
                        <h3 className="font-titulo text-white tracking-wide uppercase">Dónde estamos</h3>
                        <p>Geltoki Kalea 15 20160 Lasarte-Oria España</p>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2905.11949708274!2d-2.0221676000000075!3d43.2698723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd51b1ac7724f0a3%3A0x7fd452f0d7fe76ee!2sC.%20Estaci%C3%B3n%2C%2015%2C%2020160%20Lasarte%2C%20Guip%C3%BAzcoa!5e0!3m2!1ses!2ses!4v1796897064476!5m2!1ses!2ses" className="w-full h-48 rounded-lg border-0" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
                    </div>
                </div>
                <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
                    © 2026 Namie Sushi ·  
                    <NavLink to="/aviso-legal" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}> Aviso legal </NavLink> · 
                    <NavLink to="/privacidad" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}> Privacidad </NavLink> · 
                    <NavLink to="/cookies" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}> Cookies </NavLink> ·
                    <NavLink to="/alergenos" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white'}> Alérgenos </NavLink>
                </div>
            </footer>
        </>
    )
}