const IVA = 0.21

// Convertir los id en piezas completas
export function obtenerPiezas(categorias, seleccion) {
  const piezas = {}
  for (const categoria of categorias) {
    const pieza = categoria.piezas.find((p) => p.id === seleccion[categoria.id])
    if (pieza) piezas[categoria.id] = pieza
  }
  return piezas
}

// Añadir el iva al precio
export function calcularPrecios(piezas) {
  const subtotal = Object.values(piezas).reduce((suma, pieza) => suma + pieza.precio, 0)
  const iva = subtotal * IVA
  return { subtotal, iva, total: subtotal + iva }
}