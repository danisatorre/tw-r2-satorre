import { useEffect, useMemo, useState } from 'react'
import AvisosCompatibilidad from './components/AvisosCompatibilidad.jsx'
import Resumen from './components/Resumen.jsx'
import SeccionCategoria from './components/SeccionCategoria.jsx'
import categorias from './data/componentes.json'
import { guardar, leer } from './utils/almacen.js'
import { comprobarCompatibilidad } from './utils/compatibilidad.js'
import { calcularPrecios, obtenerPiezas } from './utils/presupuesto.js'

export default function App() {
  const [seleccion, setSeleccion] = useState(() => leer('tw-r2-seleccion', {}))

  const piezas = useMemo(() => obtenerPiezas(categorias, seleccion), [seleccion])
  const precios = useMemo(() => calcularPrecios(piezas), [piezas])
  const avisos = useMemo(() => comprobarCompatibilidad(piezas), [piezas])

  useEffect(() => {
    guardar('tw-r2-seleccion', seleccion)
  }, [seleccion])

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

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-10">
          {categorias.map((categoria) => (
            <SeccionCategoria
              key={categoria.id}
              categoria={categoria}
              idElegida={seleccion[categoria.id]}
              onElegir={(idPieza) => elegirPieza(categoria.id, idPieza)}
            />
          ))}
        </div>

        <aside className="space-y-4 self-start lg:sticky lg:top-4">
          <Resumen
            categorias={categorias}
            piezas={piezas}
            precios={precios}
            onReiniciar={() => setSeleccion({})}
          />
          <AvisosCompatibilidad avisos={avisos} />
        </aside>
      </main>
    </div>
  )
}