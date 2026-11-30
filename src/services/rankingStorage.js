// nombre con el q se guarda el ranking dentro de localStorage
const CLAVE = 'reto-musical-ranking'

// lee el ranking guardado
// localStorage solo guarda texto, por eso hay q pasarlo a array con JSON.parse
// el try/catch es por si lo q hay guardado esta mal y peta, entonces devuelve la lista vacia
// uso localStorage y no sessionStorage porque el enunciado dice q se guarde en el equipo, no en la sesion
export function leerRanking() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE))
    return Array.isArray(datos) ? datos : [] // si no es un array (o no habia nada) devuelve []
  } catch {
    return []
  }
}

// guarda el ranking, lo pasa de array a texto con JSON.stringify
// si no se puede guardar (navegacion privada por ej) no hace nada y el ranking se queda solo en memoria
export function guardarRanking(entradas) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(entradas))
  } catch {
    // no hace falta hacer nada
  }
}
