import { ref } from 'vue'
import { defineStore } from 'pinia'
import { leerRanking, guardarRanking } from '../services/rankingStorage'

export const MAX_RANKING = 10

export function compararEntradas(a, b) {
  return (
    b.puntos - a.puntos ||
    a.tiempoEscucha - b.tiempoEscucha ||
    a.fecha.localeCompare(b.fecha)
  )
}

export const useRankingStore = defineStore('ranking', () => {
  const entradas = ref(leerRanking().sort(compararEntradas).slice(0, MAX_RANKING))

  const ultimoId = ref(null)
  const ultimaPosicion = ref(null)

  function registrarResultado(resultado) {
    const nueva = {
      ...resultado,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fecha: new Date().toISOString(),
    }

    const ordenadas = [...entradas.value, nueva].sort(compararEntradas)
    const posicion = ordenadas.findIndex((entrada) => entrada.id === nueva.id) + 1

    entradas.value = ordenadas.slice(0, MAX_RANKING)
    guardarRanking(entradas.value)

    ultimoId.value = nueva.id
    ultimaPosicion.value = posicion
    return posicion
  }

  return { entradas, ultimoId, ultimaPosicion, registrarResultado }
})
