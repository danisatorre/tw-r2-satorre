import { useState } from 'react'
import { formatearPrecio } from '../utils/precio.js'
import { calcularPrecios, obtenerPiezas } from '../utils/presupuesto.js'

export default function Comparador({ categorias, guardadas }) {
  const [idA, setIdA] = useState(guardadas[0].id)
  const [idB, setIdB] = useState(guardadas[1].id)

  const elegidas = [
    guardadas.find((c) => c.id === idA) ?? guardadas[0],
    guardadas.find((c) => c.id === idB) ?? guardadas[1],
  ]
  const columnas = elegidas.map((c) => {
    const piezas = obtenerPiezas(categorias, c.seleccion)
    return { piezas, total: calcularPrecios(piezas).total }
  })
  const cambiar = [setIdA, setIdB]

  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-4" aria-labelledby="comparar">
      <h2 id="comparar" className="mb-3 text-lg font-semibold">Comparar configuraciones</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-xl table-fixed text-left text-sm">
          <thead>
            <tr>
              <th scope="col" className="w-36 p-2 font-normal text-slate-400">Categoría</th>
              {elegidas.map((elegida, i) => (
                <th key={i} scope="col" className="p-2">
                  <select
                    aria-label={`Configuración ${i + 1}`}
                    value={elegida.id}
                    onChange={(e) => cambiar[i](e.target.value)}
                    className="w-full rounded border border-slate-600 bg-slate-900 px-2 py-1"
                  >
                    {guardadas.map((c) => (
                      <option key={c.id} value={c.id}>{c.nombre}</option>
                    ))}
                  </select>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categorias.map(({ id, nombre }) => {
              const [a, b] = columnas.map((c) => c.piezas[id])
              const distinta = a?.id !== b?.id
              return (
                <tr key={id} className={`border-t border-slate-700 ${distinta ? 'bg-slate-700/50' : ''}`}>
                  <th scope="row" className="p-2 font-normal text-slate-400">{nombre}</th>
                  <td className="p-2">{a?.nombre ?? '—'}</td>
                  <td className="p-2">{b?.nombre ?? '—'}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-slate-500 font-semibold">
              <th scope="row" className="p-2">Total con IVA</th>
              {columnas.map((c, i) => (
                <td key={i} className="p-2 text-amber-400">{formatearPrecio(c.total)}</td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}