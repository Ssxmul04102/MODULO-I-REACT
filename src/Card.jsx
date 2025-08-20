import { useState } from "react";

export default 
function Card() {

     const[darkMode, setDarkMode] = useState(false)

     const toggleTheme = () => setDarkMode(!darkMode)


    return (
        <div className="max-w-sm mx-auto p-6 bg-white shadow-md rounded-lg">
          <img src="https://i.pravatar.cc/150" alt="avatar" className="rounded-full w-32 h32 mx-auto"/>
          <h2 className="mt-4 text-2xl font-semibold text-gray-800 text-center">Johan Castillo</h2>
          <p className="mt-2 text-gray-600 text-center">Desarrolador Front-End apasionado por React y el diseño UI/UX</p>
          <button onClick={toggleTheme} className={`mt-4 px-4 py-2 rounded ${darkMode ? `bg-red-500 text-white` :`bg-gary-200 text-yellow-800`} transition duration-600 translate-x-20`}>Cambiar Tema Color</button>
        </div>
    )
}