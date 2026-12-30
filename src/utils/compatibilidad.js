const CONSUMO_BASE = 75
const MARGEN = 1.2

export function calcularPotenciaNecesaria({ procesador, grafica }) {
  const consumo = CONSUMO_BASE + (procesador?.consumo ?? 0) + (grafica?.consumo ?? 0)
  return Math.ceil(consumo * MARGEN)
}

// Lista de avisos
export function comprobarCompatibilidad(piezas) {
  const { procesador, placa, ram, grafica, fuente } = piezas
  const avisos = []

  if (procesador && placa) {
    avisos.push(
      procesador.socket === placa.socket
        ? { tipo: 'ok', texto: `Procesador y placa usan el socket ${placa.socket}.` }
        : {
            tipo: 'error',
            texto: `El procesador es ${procesador.socket} y la placa ${placa.socket}: no encajan.`,
          },
    )
  }

  if (placa && ram && placa.ram !== ram.ram) {
    avisos.push({ tipo: 'error', texto: `La placa usa ${placa.ram} y la memoria es ${ram.ram}.` })
  }

  if (fuente && (procesador || grafica)) {
    const necesaria = calcularPotenciaNecesaria(piezas)
    avisos.push(
      fuente.potencia >= necesaria
        ? { tipo: 'ok', texto: `Fuente suficiente: ${fuente.potencia} W de ${necesaria} W recomendados.` }
        : {
            tipo: 'error',
            texto: `Fuente insuficiente: ${fuente.potencia} W y se recomiendan ${necesaria} W.`,
          },
    )
  }

  return avisos
}