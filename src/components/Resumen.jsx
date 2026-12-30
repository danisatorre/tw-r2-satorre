import { formatearPrecio } from '../utils/precio.js'

export default function Resumen({ categorias, piezas, precios, onReiniciar }) {
  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-4" aria-labelledby="resumen">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="resumen" className="text-lg font-semibold">Resumen</h2>
        <button
          type="button"
          onClick={onReiniciar}
          className="cursor-pointer text-sm text-slate-300 underline hover:text-white"
        >
          Reiniciar
        </button>
      </div>
      <ul className="space-y-2 text-sm">
        {categorias.map(({ id, nombre }) => (
          <li key={id} className="flex justify-between gap-3">
            <span className="min-w-0">
              <span className="block text-slate-400">{nombre}</span>
              {piezas[id]?.nombre ?? 'Sin elegir'}
            </span>
            {piezas[id] && <span className="shrink-0">{formatearPrecio(piezas[id].precio)}</span>}
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-2 gap-y-1 border-t border-slate-700 pt-3 text-sm">
        <dt className="text-slate-400">Subtotal</dt>
        <dd className="text-right">{formatearPrecio(precios.subtotal)}</dd>
        <dt className="text-slate-400">IVA (21 %)</dt>
        <dd className="text-right">{formatearPrecio(precios.iva)}</dd>
        <dt className="text-lg font-semibold">Total</dt>
        <dd className="text-right text-lg font-semibold text-amber-400">
          {formatearPrecio(precios.total)}
        </dd>
      </dl>
    </section>
  )
}