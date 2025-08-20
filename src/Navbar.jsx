import { useState } from "react";
export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
            <h1 className="text_xl font-bold">Mi App</h1>

            <ul className="hidden sm:flex gap-x-6">
                <li>
                    <a href="#"className="hover:underline hover:text-gray-200">Inicio</a>
                </li>
                <li>
                    <a href="#"className="hover:underline hover:text-gray-200">Servicios</a>
                </li>
                <li>
                    <a href="#"className="hover:underline hover:text-gray-200">Contacto</a>
                </li>

            </ul>

            <button className="sm:hidden text-2x1" onClick={() => setOpen(!open)}>
                {open ? '✖' : '☰'}
            </button>
            {open && ( 
                <ul className="absolute top-14 left-0 w-full bg-orange-600 flex flex-col items-center gap-y-4 py-4 sm:hidden">
                     <li><a href="#" className="hover:underline hover:text-gray-200">Inicio</a></li>
                     <li><a href="#" className="hover:underline hover:text-gray-200">Servicios</a></li>
                     <li><a href="#" className="hover:underline hover:text-gray-200">Contacto</a></li>
                </ul>
            )}
       </nav> 
       
    ); 
}