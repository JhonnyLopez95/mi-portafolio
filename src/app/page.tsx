export default function Home() {
  const nombre = "Jhonny";
  const meta = "Crear mi portafolio con Next.js";

  return (
    <main className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Hola {nombre} 👋</h1>
      <p>{meta}</p>
    </main>
  );
}
