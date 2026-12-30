import { useEffect, useMemo, useState } from 'react'
import AvisosCompatibilidad from './components/AvisosCompatibilidad.jsx'
import Comparador from './components/Comparador.jsx'
import Configuraciones from './components/Configuraciones.jsx'
import FiltroGama from './components/FiltroGama.jsx'
import Resumen from './components/Resumen.jsx'
import SeccionCategoria from './components/SeccionCategoria.jsx'
import categorias from './data/componentes.json'
import { guardar, leer } from './utils/almacen.js'
import { comprobarCompatibilidad } from './utils/compatibilidad.js'
import { calcularPrecios, obtenerPiezas } from './utils/presupuesto.js'

const MAXIMO_GUARDADAS = 3

export default function App() {
  const [seleccion, setSeleccion] = useState(() => leer('tw-r2-seleccion', {}))
  const [guardadas, setGuardadas] = useState(() => leer('tw-r2-guardadas', []))
  const [gama, setGama] = useState('todas')

  const piezas = useMemo(() => obtenerPiezas(categorias, seleccion), [seleccion])
  const precios = useMemo(() => calcularPrecios(piezas), [piezas])
  const avisos = useMemo(() => comprobarCompatibilidad(piezas), [piezas])

  useEffect(() => {
    guardar('tw-r2-seleccion', seleccion)
  }, [seleccion])

  useEffect(() => {
    guardar('tw-r2-guardadas', guardadas)
  }, [guardadas])

  function elegirPieza(idCategoria, idPieza) {
    setSeleccion({ ...seleccion, [idCategoria]: idPieza })
  }

  function guardarConfiguracion(nombre) {
    if (guardadas.length >= MAXIMO_GUARDADAS) return
    setGuardadas([...guardadas, { id: crypto.randomUUID(), nombre, seleccion }])
  }

  function borrarConfiguracion(id) {
    setGuardadas(guardadas.filter((c) => c.id !== id))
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
          <FiltroGama gama={gama} onCambiar={setGama} />
          {categorias.map((categoria) => (
            <SeccionCategoria
              key={categoria.id}
              categoria={categoria}
              gama={gama}
              idElegida={seleccion[categoria.id]}
              onElegir={(idPieza) => elegirPieza(categoria.id, idPieza)}
            />
          ))}
          {guardadas.length >= 2 && <Comparador categorias={categorias} guardadas={guardadas} />}
        </div>

        <aside className="space-y-4 self-start lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
          <Resumen
            categorias={categorias}
            piezas={piezas}
            precios={precios}
            onReiniciar={() => setSeleccion({})}
          />
          <AvisosCompatibilidad avisos={avisos} />
          <Configuraciones
            guardadas={guardadas}
            maximo={MAXIMO_GUARDADAS}
            puedeGuardar={Object.keys(seleccion).length > 0}
            onGuardar={guardarConfiguracion}
            onCargar={(configuracion) => setSeleccion(configuracion.seleccion)}
            onBorrar={borrarConfiguracion}
          />
        </aside>
      </main>
    </div>
  )
}