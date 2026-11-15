const CLAVE = 'reto-musical-ranking'

export function leerRanking() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE))
    return Array.isArray(datos) ? datos : []
  } catch {
    return []
  }
}

export function guardarRanking(entradas) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(entradas))
  } catch {
  }
}
