import Link from "next/link"
//Next/link me permite navegar entre paginas sin recargar la pagina web (SPA -> Single Page Application). Asi cuando haga clic en un enlace, no se recargara completamente la app, solo cambia el contenido nada mas//

import { FaJs } from "react-icons/fa"
// { FaJs } Este proviene de la libreria de react/icon 

//Esta es una funcion de react que nos permite definir un componente//
//export default significa que va a exportar por defecto este componente (Esto es para que Next lo use como una pagina)//
// JavaScriptRetos es el nombre del componente//
export default function JavaScriptRetos () {
    // Todo lo que está dentro del return ( ... ) es JSX — una mezcla entre HTML y JavaScript.//
    return (
    <main className="p-10 text-center min-h-screen bg-gradient-to-b from-yellow-100 via-yellow-200 to-yellow-300">
      <FaJs className="text-6xl text-yellow-600 mx-auto mb-4" />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Retos de JavaScript</h1>
      <p className="text-gray-700 mb-8">
        Aquí estarán tus ejercicios prácticos de JavaScript puro.
      </p>

      <ul className="text-left max-w-md mx-auto list-disc pl-6 text-gray-800 space-y-2">
        <li>Reto 1: Variables y tipos básicos</li>
        <li>Reto 2: Funciones y condicionales</li>
        <li>Reto 3: Arreglos y ciclos</li>
      </ul>

      <Link
        href="/retos"
        className="mt-10 inline-block bg-gray-800 text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition">
        Volver a Retos
      </Link>
    </main>
    )
}