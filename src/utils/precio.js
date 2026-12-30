const formato = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function formatearPrecio(precio) {
  return formato.format(precio)
}