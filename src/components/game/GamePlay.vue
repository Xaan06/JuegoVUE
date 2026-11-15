<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useGameStore } from '../../stores/game'
import { useAudioClip } from '../../composables/useAudioClip'
import GameHeader from './GameHeader.vue'
import AudioClip from './AudioClip.vue'
import AnswerOption from './AnswerOption.vue'
import FeedbackMessage from './FeedbackMessage.vue'

const DURACION = 5

const gameStore = useGameStore()
const audio = useAudioClip()

const tiempoRestante = ref(DURACION)
const cuentaActiva = ref(false)
let inicioCuenta = 0
let intervalo = null

const pregunta = computed(() => gameStore.preguntaActual)
const respondida = computed(() => gameStore.estadoRespuesta !== null)
const numeroPregunta = computed(() => String(gameStore.indice + 1).padStart(2, '0'))
const progreso = computed(() => ((gameStore.indice + 1) / gameStore.totalPreguntas) * 100)

function msTranscurridos() {
  return Math.min(performance.now() - inicioCuenta, DURACION * 1000)
}

function empezarCuenta() {
  pararCuenta()
  inicioCuenta = performance.now()
  cuentaActiva.value = true
  intervalo = setInterval(() => {
    const ms = msTranscurridos()
    tiempoRestante.value = Math.max(0, DURACION - ms / 1000)
    if (ms >= DURACION * 1000) {
      pararCuenta()
      audio.detener()
      gameStore.agotarTiempo(ms)
    }
  }, 100)
}

function pararCuenta() {
  clearInterval(intervalo)
  intervalo = null
  cuentaActiva.value = false
}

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

watch(() => gameStore.indice, prepararPregunta, { immediate: true })

function elegirRespuesta(respuesta) {
  if (respondida.value || !cuentaActiva.value) return
  const ms = msTranscurridos()
  pararCuenta()
  audio.detener()
  gameStore.responder(respuesta, ms)
}

function estadoOpcion(opcion) {
  if (!respondida.value) return 'normal'
  if (opcion === pregunta.value.correcta) return 'correcta'
  if (opcion === gameStore.respuestaElegida) return 'incorrecta'
  return 'apagada'
}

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
