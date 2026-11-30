import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { preguntas } from '../data/preguntas'
import { useRankingStore } from './ranking'

// numeros fijos del juego, si quiero cambiar algo lo cambio aqui y ya
export const PREGUNTAS_POR_PARTIDA = 10
export const PUNTOS_ACIERTO = 10
export const PUNTOS_FALLO = -5

// baraja una lista (fisher-yates), es js normal no tiene nada de vue
// hace una copia primero para no desordenar la lista original de preguntas.js
// va desde el final hacia atras y cambia cada elemento por otro al azar
function mezclar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)) // posicion al azar entre 0 e i
    ;[copia[i], copia[j]] = [copia[j], copia[i]] // intercambia los dos (el ; de delante es para q no se pegue a la linea de arriba)
  }
  return copia
}

// el store de la partida, todos los componentes q hacen useGameStore() comparten estos datos
export const useGameStore = defineStore('game', () => {
  // ---- datos (ref) ----
  const fase = ref('inicio') // 'inicio' (pide nombre) | 'jugando' | 'fin'. contestview mira esto para saber q enseñar
  const nombreJugador = ref('')
  const preguntasPartida = ref([]) // las 10 de esta partida
  const indice = ref(0) // en q pregunta voy, empieza en 0
  const puntuacion = ref(0)
  const aciertos = ref(0)
  const fallos = ref(0)
  const sinResponder = ref(0)
  const tiempoEscucha = ref(0) // ms q ha escuchado en total, sirve para desempatar en el ranking
  const respuestaElegida = ref('') // el texto del boton q ha pulsado
  const estadoRespuesta = ref(null) // null = aun no ha respondido | 'acierto' | 'fallo' | 'tiempo'
  const posicionRanking = ref(null)

  // ---- datos calculados (computed), se actualizan solos ----

  // la pregunta en la q voy. si cambia el indice esto cambia solo
  const preguntaActual = computed(() => preguntasPartida.value[indice.value] ?? null)

  // cuantas preguntas hay (10)
  const totalPreguntas = computed(() => preguntasPartida.value.length)

  // true si estoy en la ultima (indice 9, porque se cuenta desde 0)
  const esUltimaPregunta = computed(() => indice.value === totalPreguntas.value - 1)

  // % de aciertos, 7 de 10 = 70. si no hay preguntas devuelve 0 para no dividir entre 0
  const precision = computed(() =>
    totalPreguntas.value ? Math.round((aciertos.value / totalPreguntas.value) * 100) : 0,
  )

  // ---- funciones (acciones), son las unicas q cambian los datos ----

  // empieza la partida, la llama playerform al darle a comenzar (y gameresult al volver a jugar)
  // 1. guarda el nombre sin espacios
  // 2. baraja las respuestas de cada pregunta
  // 3. baraja las 20 preguntas y se queda con 10
  // 4. pone todo a 0 y cambia la fase a 'jugando'
  function iniciarPartida(nombre) {
    nombreJugador.value = nombre.trim()

    // map recorre las 20 y hace una copia de cada una pero con las respuestas mezcladas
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
    fase.value = 'jugando' // aqui contestview cambia playerform por gameplay
  }

  // cuando el jugador pulsa una respuesta (la llama gameplay)
  // mira si es la correcta comparando el texto, no la posicion, porque las respuestas estan barajadas
  // acierto +10, fallo -5
  function responder(respuesta, msEscuchados) {
    // si no estoy jugando o ya habia respondido no hace nada (asi no suma dos veces con doble click)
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

  // cuando se acaban los 5 segundos sin responder (la llama gameplay)
  // los puntos no cambian, solo marca 'tiempo' y suma uno a sin responder
  function agotarTiempo(msEscuchados) {
    if (fase.value !== 'jugando' || estadoRespuesta.value) return
    estadoRespuesta.value = 'tiempo'
    tiempoEscucha.value += msEscuchados
    sinResponder.value++
  }

  // boton de siguiente pregunta / ver resultados
  // si era la ultima termina la partida, si no pasa a la siguiente
  // al hacer indice++ el watch de gameplay lo ve y pone la cancion nueva
  function siguientePregunta() {
    if (!estadoRespuesta.value) return // no te deja saltar sin responder
    if (esUltimaPregunta.value) {
      terminarPartida()
      return
    }
    indice.value++
    respuestaElegida.value = ''
    estadoRespuesta.value = null // la pregunta nueva vuelve a estar abierta
  }

  // se llama sola al acabar la ultima pregunta
  // le manda el resultado al store del ranking, este lo guarda y le devuelve la posicion
  // useRankingStore va aqui dentro porque pinia tiene q estar ya activado
  function terminarPartida() {
    const ranking = useRankingStore()
    posicionRanking.value = ranking.registrarResultado({
      nombre: nombreJugador.value,
      puntos: puntuacion.value,
      aciertos: aciertos.value,
      total: totalPreguntas.value,
      precision: precision.value,
      tiempoEscucha: Math.round(tiempoEscucha.value) / 1000, // pasa de ms a segundos
    })
    fase.value = 'fin' // contestview enseña gameresult
  }

  // vuelve a la pantalla del nombre, la llama contestview cuando te vas a otra pagina
  // el nombre no lo borra para q al volver ya este escrito
  function reiniciar() {
    fase.value = 'inicio'
    preguntasPartida.value = []
    respuestaElegida.value = ''
    estadoRespuesta.value = null
  }

  // solo lo q pongo aqui se puede usar desde fuera (mezclar y terminarPartida no, son internas)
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
