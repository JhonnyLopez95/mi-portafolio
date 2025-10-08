import Link from "next/link";
import { SiTypescript } from "react-icons/si";

export default function TypeScriptRetos() {
  return (
    <main className="p-10 text-center min-h-screen bg-gradient-to-b from-blue-100 via-blue-200 to-blue-300">
      <SiTypescript className="text-6xl text-blue-700 mx-auto mb-4" />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Retos de TypeScript</h1>
      <p className="text-gray-700 mb-8">
        Aquí estarán tus ejercicios aplicando tipado y buenas prácticas con TypeScript.
      </p>

      <ul className="text-left max-w-md mx-auto list-disc pl-6 text-gray-800 space-y-2">
        <li>Reto 1: Tipado básico</li>
        <li>Reto 2: Interfaces y objetos</li>
        <li>Reto 3: Funciones tipadas</li>
      </ul>

      <Link
        href="/retos"
        className="mt-10 inline-block bg-gray-800 text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition">
        Volver a Retos
      </Link>
    </main>
  );
}
