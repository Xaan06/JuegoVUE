import { ref } from 'vue'
import { defineStore } from 'pinia'
import { leerRanking, guardarRanking } from '../services/rankingStorage'

export const MAX_RANKING = 10

// dice el orden de dos jugadores, se usa con sort
// negativo = a va antes, positivo = b va antes, 0 = iguales
// el || pasa al siguiente criterio solo si hay empate (porque 0 cuenta como falso):
// 1. mas puntos primero (b - a, de mayor a menor)
// 2. si empatan, menos tiempo de escucha primero (a - b, de menor a mayor)
// 3. si siguen empatados, el q jugo antes
export function compararEntradas(a, b) {
  return (
    b.puntos - a.puntos ||
    a.tiempoEscucha - b.tiempoEscucha ||
    a.fecha.localeCompare(b.fecha)
  )
}

// store del ranking
export const useRankingStore = defineStore('ranking', () => {
  // las 10 mejores, las lee de localStorage nada mas crearse el store
  const entradas = ref(leerRanking().sort(compararEntradas).slice(0, MAX_RANKING))

  const ultimoId = ref(null) // id de mi ultima partida, para resaltarla en la tabla
  const ultimaPosicion = ref(null) // en q puesto quede (puede ser mas de 10)

  // mete una partida nueva en el ranking y devuelve en q posicion ha quedado
  // la llama terminarPartida de game.js
  function registrarResultado(resultado) {
    // copia el resultado y le añade un id unico y la fecha de ahora
    // el id es la hora en ms + unas letras al azar, no vale el nombre porque se puede repetir
    const nueva = {
      ...resultado,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fecha: new Date().toISOString(),
    }

    // junta las 10 q habia + la nueva y las ordena
    const ordenadas = [...entradas.value, nueva].sort(compararEntradas)
    // busca donde ha caido la nueva. +1 porque findIndex empieza en 0
    // IMPORTANTE: se calcula antes de recortar, asi si quedo 11 se sabe q es el 11
    const posicion = ordenadas.findIndex((entrada) => entrada.id === nueva.id) + 1

    // se queda solo con las 10 primeras y las guarda en localStorage
    entradas.value = ordenadas.slice(0, MAX_RANKING)
    guardarRanking(entradas.value)

    ultimoId.value = nueva.id
    ultimaPosicion.value = posicion
    return posicion
  }

  return { entradas, ultimoId, ultimaPosicion, registrarResultado }
})
