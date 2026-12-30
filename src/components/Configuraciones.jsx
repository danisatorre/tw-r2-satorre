import { useState } from 'react'

export default function Configuraciones({
  guardadas,
  maximo,
  puedeGuardar,
  onGuardar,
  onCargar,
  onBorrar,
}) {
  const [nombre, setNombre] = useState('')
  const lleno = guardadas.length >= maximo

  function enviar(evento) {
    evento.preventDefault()
    if (nombre.trim() === '') return
    onGuardar(nombre.trim())
    setNombre('')
  }

  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-4" aria-labelledby="guardadas">
      <h2 id="guardadas" className="mb-3 text-lg font-semibold">
        Guardadas ({guardadas.length}/{maximo})
      </h2>

      <ul className="mb-3 space-y-2 text-sm">
        {guardadas.map((configuracion) => (
          <li key={configuracion.id} className="flex items-center gap-3">
            <span className="min-w-0 flex-1 truncate">{configuracion.nombre}</span>
            <button
              type="button"
              onClick={() => onCargar(configuracion)}
              aria-label={`Cargar ${configuracion.nombre}`}
              className="cursor-pointer text-amber-400 underline"
            >
              Cargar
            </button>
            <button
              type="button"
              onClick={() => onBorrar(configuracion.id)}
              aria-label={`Borrar ${configuracion.nombre}`}
              className="cursor-pointer text-red-300 underline"
            >
              Borrar
            </button>
          </li>
        ))}
      </ul>

      {lleno ? (
        <p className="text-sm text-slate-400">Borra una configuración para guardar otra.</p>
      ) : (
        <form onSubmit={enviar} className="flex gap-2">
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={30}
            aria-label="Nombre de la configuración"
            placeholder="Ej.: PC para jugar"
            className="min-w-0 flex-1 rounded border border-slate-600 bg-slate-900 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={!puedeGuardar || nombre.trim() === ''}
            className="cursor-pointer rounded bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Guardar
          </button>
        </form>
      )}
    </section>
  )
}