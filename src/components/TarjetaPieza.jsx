import { formatearPrecio } from '../utils/precio.js'

export default function TarjetaPieza({ pieza }) {
  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h3 className="font-medium">{pieza.nombre}</h3>
      <ul className="mt-2 text-sm text-slate-400">
        {pieza.caracteristicas.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="mt-3 font-semibold text-amber-400">{formatearPrecio(pieza.precio)}</p>
    </article>
  )
}