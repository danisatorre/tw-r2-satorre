import TarjetaPieza from './TarjetaPieza.jsx'

export default function SeccionCategoria({ categoria, gama, idElegida, onElegir }) {
  const piezas =
    gama === 'todas' ? categoria.piezas : categoria.piezas.filter((p) => p.gama === gama)

  return (
    <section aria-labelledby={`cat-${categoria.id}`}>
      <h2 id={`cat-${categoria.id}`} className="mb-3 text-lg font-semibold">
        {categoria.nombre}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {piezas.map((pieza) => (
          <TarjetaPieza
            key={pieza.id}
            pieza={pieza}
            elegida={pieza.id === idElegida}
            onElegir={() => onElegir(pieza.id)}
          />
        ))}
      </div>
    </section>
  )
}