<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useGameStore } from '../../stores/game'
import { useAudioClip } from '../../composables/useAudioClip'
import GameHeader from './GameHeader.vue'
import AudioClip from './AudioClip.vue'
import AnswerOption from './AnswerOption.vue'
import FeedbackMessage from './FeedbackMessage.vue'

// gameplay es el padre de la pantalla de juego, el q lo coordina todo:
// pone la cancion, lleva la cuenta atras, recibe los clicks y decide los colores

const DURACION = 5 // segundos q suena cada cancion = tiempo q tienes para responder

const gameStore = useGameStore()
const audio = useAudioClip() // todo lo de howler esta en el composable

const tiempoRestante = ref(DURACION) // lo q enseña audioclip (5 -> 4.9 -> 4.8...)
const cuentaActiva = ref(false) // true mientras corren los 5 seg. si es false los botones estan bloqueados
let inicioCuenta = 0 // hora en la q empezo a sonar (no hace falta ref porque no se pinta)
let intervalo = null // el setInterval, lo guardo para poder pararlo

// datos calculados para el template
const pregunta = computed(() => gameStore.preguntaActual)
const respondida = computed(() => gameStore.estadoRespuesta !== null) // true si ya respondio o se acabo el tiempo
const numeroPregunta = computed(() => String(gameStore.indice + 1).padStart(2, '0')) // 1 -> "01"
const progreso = computed(() => ((gameStore.indice + 1) / gameStore.totalPreguntas) * 100) // % de la barra

// cuantos ms han pasado desde q empezo a sonar
// uso la hora real (performance.now) y no un contador porque setInterval no es exacto
// el Math.min es para q nunca pase de 5000
function msTranscurridos() {
  return Math.min(performance.now() - inicioCuenta, DURACION * 1000)
}

// empieza la cuenta atras, se llama cuando la cancion empieza a sonar (no antes)
// cada 100ms actualiza el tiempo q queda y si llega a 5 seg corta y avisa al store
function empezarCuenta() {
  pararCuenta() // por si habia otra cuenta
  inicioCuenta = performance.now() // apunto la hora de inicio
  cuentaActiva.value = true // ya se puede responder
  intervalo = setInterval(() => {
    const ms = msTranscurridos()
    tiempoRestante.value = Math.max(0, DURACION - ms / 1000)
    if (ms >= DURACION * 1000) {
      // se acabo el tiempo sin responder
      pararCuenta()
      audio.detener()
      gameStore.agotarTiempo(ms)
    }
  }, 100)
}

// para el setInterval y bloquea los botones
function pararCuenta() {
  clearInterval(intervalo)
  intervalo = null
  cuentaActiva.value = false
}

// prepara cada pregunta nueva: resetea el tiempo y pone la cancion
// le paso empezarCuenta como callback para q el composable la llame cuando suene
// si el audio falla tambien empiezo la cuenta para q se pueda responder igual
function prepararPregunta() {
  if (!pregunta.value) return
  pararCuenta()
  tiempoRestante.value = DURACION
  audio.reproducirFragmento(pregunta.value.audio, {
    duracion: DURACION,
    alEmpezar: empezarCuenta,
    alFallar: empezarCuenta,
  })
}

// el watch vigila el indice: cuando el store hace indice++ se llama a prepararPregunta solo
// immediate: true -> tambien se ejecuta nada mas aparecer el componente, si no la pregunta 1 no sonaria
watch(() => gameStore.indice, prepararPregunta, { immediate: true })

// se ejecuta cuando un answeroption hace emit('elegir', texto)
// orden importante: primero mido el tiempo, luego paro todo, luego le paso la respuesta al store
function elegirRespuesta(respuesta) {
  if (respondida.value || !cuentaActiva.value) return // ya respondio o aun no suena
  const ms = msTranscurridos()
  pararCuenta()
  audio.detener()
  gameStore.responder(respuesta, ms)
}

// decide de q color va cada boton, el orden de los if es lo q hace q funcione:
// - sin responder -> normal
// - la correcta -> verde siempre
// - la q he pulsado (si no era la correcta) -> roja
// - el resto -> apagadas
// si se acaba el tiempo respuestaElegida esta vacia asi q solo sale la verde
function estadoOpcion(opcion) {
  if (!respondida.value) return 'normal'
  if (opcion === pregunta.value.correcta) return 'correcta'
  if (opcion === gameStore.respuestaElegida) return 'incorrecta'
  return 'apagada'
}

// si me voy a otra pagina a mitad de pregunta paro el setInterval (en una spa no se para solo)
onBeforeUnmount(pararCuenta)
</script>

<template>
  <section v-if="pregunta" class="question-panel" aria-labelledby="question-title">
    <GameHeader />

    <div class="question-progress">
      <span>
        Pregunta <strong>{{ numeroPregunta }}</strong>
        <span class="progress-total"> / {{ gameStore.totalPreguntas }}</span>
      </span>
      <span class="time-label">{{ DURACION }} segundos</span>
    </div>
    <div class="progress-track" aria-label="Progreso de la partida">
      <span :style="{ width: `${progreso}%` }"></span>
    </div>

    <AudioClip :estado="audio.estado.value" :tiempo-restante="tiempoRestante" :duracion="DURACION" />

    <div class="question-copy">
      <p class="eyebrow">Escucha y elige</p>
      <h1 id="question-title">{{ pregunta.enunciado }}</h1>
    </div>

    <div class="answer-list" aria-label="Respuestas posibles">
      
      <AnswerOption
        v-for="(respuesta, index) in pregunta.respuestas"
        :key="respuesta"
        :texto="respuesta"
        :numero="index + 1"
        :estado="estadoOpcion(respuesta)"
        :deshabilitada="respondida || !cuentaActiva"
        @elegir="elegirRespuesta"
      />
    </div>

    <div v-if="respondida" class="after-answer">
      <FeedbackMessage
        :estado="gameStore.estadoRespuesta"
        :correcta="pregunta.correcta"
        :nombre="gameStore.nombreJugador"
      />
      <p class="song-info">Sonaba: <strong>{{ pregunta.correcta }}</strong> · {{ pregunta.artista }}</p>
      <button class="button-primary" type="button" @click="gameStore.siguientePregunta">
        {{ gameStore.esUltimaPregunta ? 'Ver resultados' : 'Siguiente pregunta' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.question-panel { width: min(100%, 760px); margin: 0 auto 18px; padding: clamp(24px, 5vw, 42px); border: 1px solid var(--line); background: var(--surface); }
.question-progress { display: flex; justify-content: space-between; gap: 16px; margin: 22px 0 9px; color: var(--text-secondary); font-size: .82rem; }
.question-progress strong { color: var(--text-primary); }
.progress-total { color: var(--text-muted); }
.time-label { color: var(--text-muted); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; }
.progress-track { height: 3px; overflow: hidden; background: #494542; }
.progress-track > span { display: block; height: 100%; background: var(--accent); transition: width 300ms ease; }
.question-copy { margin-bottom: 20px; }
.question-copy .eyebrow { margin-bottom: 8px; }
h1 { max-width: 620px; margin: 0; font-size: clamp(1.65rem, 3.8vw, 2.5rem); font-weight: 520; letter-spacing: -.05em; line-height: 1.05; }
.answer-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.after-answer { display: grid; gap: 14px; margin-top: 24px; }
.song-info { margin: 0; color: var(--text-muted); font-size: .82rem; }
.song-info strong { color: var(--text-secondary); }
.after-answer .button-primary { justify-self: end; }
@media (max-width: 520px) {
  .question-panel { padding: 22px 16px; }
  .answer-list { grid-template-columns: 1fr; }
  .after-answer .button-primary { justify-self: stretch; }
}
</style>
