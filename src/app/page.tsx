import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold text-white drop-shadow-2xl">
          🚀 Next.js App Router
        </h1>
        <p className="text-2xl text-gray-300">
          SSG, ISR y CSR en acción
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pokemon"
            className="bg-gradient-to-r from-yellow-500 to-red-500 hover:from-yellow-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-xl transition transform hover:scale-105 shadow-2xl text-xl"
          >
            🎮 Pokédex
          </Link>
          
          <Link
            href="/characters"
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-xl transition transform hover:scale-105 shadow-2xl text-xl"
          >
            🛸 Rick & Morty
          </Link>
        </div>
      </div>
    </div>
  );
}