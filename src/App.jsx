import { useState } from 'react'
import SeccionCategoria from './components/SeccionCategoria.jsx'
import categorias from './data/componentes.json'

export default function App() {
  const [seleccion, setSeleccion] = useState({})

  function elegirPieza(idCategoria, idPieza) {
    setSeleccion({ ...seleccion, [idCategoria]: idPieza })
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="border-b border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-2xl font-bold">Configurador de PC</h1>
          <p className="text-slate-400">Elige una pieza de cada categoría y consulta el precio total.</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8">
        {categorias.map((categoria) => (
          <SeccionCategoria
            key={categoria.id}
            categoria={categoria}
            idElegida={seleccion[categoria.id]}
            onElegir={(idPieza) => elegirPieza(categoria.id, idPieza)}
          />
        ))}
      </main>
    </div>
  )
}