import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { preguntas } from '../data/preguntas'
import { useRankingStore } from './ranking'

export const PREGUNTAS_POR_PARTIDA = 10
export const PUNTOS_ACIERTO = 10
export const PUNTOS_FALLO = -5

function mezclar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export const useGameStore = defineStore('game', () => {
  const fase = ref('inicio')
  const nombreJugador = ref('')
  const preguntasPartida = ref([])
  const indice = ref(0)
  const puntuacion = ref(0)
  const aciertos = ref(0)
  const fallos = ref(0)
  const sinResponder = ref(0)
  const tiempoEscucha = ref(0)
  const respuestaElegida = ref('')
  const estadoRespuesta = ref(null)
  const posicionRanking = ref(null)

  const preguntaActual = computed(() => preguntasPartida.value[indice.value] ?? null)
  const totalPreguntas = computed(() => preguntasPartida.value.length)
  const esUltimaPregunta = computed(() => indice.value === totalPreguntas.value - 1)
  const precision = computed(() =>
    totalPreguntas.value ? Math.round((aciertos.value / totalPreguntas.value) * 100) : 0,
  )

  function iniciarPartida(nombre) {
    nombreJugador.value = nombre.trim()

    const conRespuestasMezcladas = preguntas.map((pregunta) => ({
      ...pregunta,
      respuestas: mezclar(pregunta.respuestas),
    }))
    preguntasPartida.value = mezclar(conRespuestasMezcladas).slice(0, PREGUNTAS_POR_PARTIDA)

    indice.value = 0
    puntuacion.value = 0
    aciertos.value = 0
    fallos.value = 0
    sinResponder.value = 0
    tiempoEscucha.value = 0
    respuestaElegida.value = ''
    estadoRespuesta.value = null
    posicionRanking.value = null
    fase.value = 'jugando'
  }

  function responder(respuesta, msEscuchados) {
    if (fase.value !== 'jugando' || estadoRespuesta.value) return

    respuestaElegida.value = respuesta
    tiempoEscucha.value += msEscuchados

    if (respuesta === preguntaActual.value.correcta) {
      estadoRespuesta.value = 'acierto'
      puntuacion.value += PUNTOS_ACIERTO
      aciertos.value++
    } else {
      estadoRespuesta.value = 'fallo'
      puntuacion.value += PUNTOS_FALLO
      fallos.value++
    }
  }

  function agotarTiempo(msEscuchados) {
    if (fase.value !== 'jugando' || estadoRespuesta.value) return
    estadoRespuesta.value = 'tiempo'
    tiempoEscucha.value += msEscuchados
    sinResponder.value++
  }

  function siguientePregunta() {
    if (!estadoRespuesta.value) return
    if (esUltimaPregunta.value) {
      terminarPartida()
      return
    }
    indice.value++
    respuestaElegida.value = ''
    estadoRespuesta.value = null
  }

  function terminarPartida() {
    const ranking = useRankingStore()
    posicionRanking.value = ranking.registrarResultado({
      nombre: nombreJugador.value,
      puntos: puntuacion.value,
      aciertos: aciertos.value,
      total: totalPreguntas.value,
      precision: precision.value,
      tiempoEscucha: Math.round(tiempoEscucha.value) / 1000,
    })
    fase.value = 'fin'
  }

  function reiniciar() {
    fase.value = 'inicio'
    preguntasPartida.value = []
    respuestaElegida.value = ''
    estadoRespuesta.value = null
  }

  return {
    fase,
    nombreJugador,
    preguntasPartida,
    indice,
    puntuacion,
    aciertos,
    fallos,
    sinResponder,
    tiempoEscucha,
    respuestaElegida,
    estadoRespuesta,
    posicionRanking,
    preguntaActual,
    totalPreguntas,
    esUltimaPregunta,
    precision,
    iniciarPartida,
    responder,
    agotarTiempo,
    siguientePregunta,
    reiniciar,
  }
})
