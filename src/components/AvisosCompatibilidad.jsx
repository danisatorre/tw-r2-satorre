const ESTILOS = {
  ok: 'border-emerald-500 bg-emerald-950 text-emerald-200',
  error: 'border-red-500 bg-red-950 text-red-200',
}

export default function AvisosCompatibilidad({ avisos }) {
  return (
    <div aria-live="polite" className="space-y-2">
      {avisos.map(({ tipo, texto }) => (
        <p key={texto} className={`rounded-lg border px-3 py-2 text-sm ${ESTILOS[tipo]}`}>
          <strong>{tipo === 'ok' ? 'Compatible. ' : 'Incompatible. '}</strong>
          {texto}
        </p>
      ))}
    </div>
  )
}