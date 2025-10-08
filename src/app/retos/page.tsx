
"use client";
import { FaReact, FaJs, FaLaptopCode } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import Link from "next/link";

export default function RetosPage() {
  const nombre = "Jhonny";

  return (
    <main className="p-10 text-center min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="mb-10">
        <FaReact className="text-6xl text-cyan-400 mx-auto animate-spin-slow" />
        <h1 className="text-4xl font-bold mt-4">🚀 Mis Retos de JavaScript y TypeScript</h1>
        <p className="mt-2 text-gray-300">
          Bienvenido, <span className="text-cyan-400 font-semibold">{nombre}</span>. Aquí irás viendo tu progreso como desarrollador 💻
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-8 mt-12">
        <Link
          href="/retos/javascript"
          className="bg-yellow-500 hover:bg-yellow-600 px-8 py-5 rounded-2xl text-lg font-medium shadow-lg flex items-center justify-center gap-3 transition-transform hover:scale-105"
        >
          <FaJs className="text-2xl" />
          Retos de JavaScript
        </Link>

        <Link
          href="/retos/typescript"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-5 rounded-2xl text-lg font-medium shadow-lg flex items-center justify-center gap-3 transition-transform hover:scale-105"
        >
          <SiTypescript className="text-2xl" />
          Retos de TypeScript
        </Link>
      </div>

      <div className="mt-16 text-gray-400 flex justify-center items-center gap-3">
        <FaLaptopCode className="text-xl" />
        <p>Hecho con <FaReact className="inline text-cyan-400" /> Next.js + React</p>
      </div>

      {/* Animación más lenta para el ícono React */}
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}

