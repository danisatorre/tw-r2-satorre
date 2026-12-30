import { formatearPrecio } from '../utils/precio.js'

export default function TarjetaPieza({ pieza, elegida, onElegir }) {
  const estilo = elegida
    ? 'border-amber-400 bg-slate-800 ring-1 ring-amber-400'
    : 'border-slate-700 bg-slate-800 hover:border-slate-500'

  return (
    <button
      type="button"
      onClick={onElegir}
      aria-pressed={elegida}
      className={`flex cursor-pointer flex-col rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${estilo}`}
    >
      <span className="font-medium">{pieza.nombre}</span>
      <span className="mt-2 text-sm text-slate-400">{pieza.caracteristicas.join(' · ')}</span>
      <span className="mt-auto flex w-full items-center justify-between pt-3">
        <span className="font-semibold text-amber-400">{formatearPrecio(pieza.precio)}</span>
        {elegida && <span className="text-sm text-amber-400">Elegida</span>}
      </span>
    </button>
  )
}