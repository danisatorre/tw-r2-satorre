const GAMAS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'entrada', texto: 'Económica' },
  { valor: 'media', texto: 'Media' },
  { valor: 'alta', texto: 'Alta' },
]

export default function FiltroGama({ gama, onCambiar }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por gama de precio">
      <span className="mr-1 text-sm text-slate-400">Gama de precio</span>
      {GAMAS.map(({ valor, texto }) => (
        <button
          key={valor}
          type="button"
          aria-pressed={gama === valor}
          onClick={() => onCambiar(valor)}
          className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors ${
            gama === valor
              ? 'border-amber-400 bg-amber-400 font-semibold text-slate-900'
              : 'border-slate-600 hover:border-slate-400'
          }`}
        >
          {texto}
        </button>
      ))}
    </div>
  )
}