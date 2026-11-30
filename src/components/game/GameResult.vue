<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useGameStore } from '../../stores/game'
import { MAX_RANKING } from '../../stores/ranking'

// pantalla del final. todo lo saca del store porque gameplay ya lo dejo apuntado ahi

const gameStore = useGameStore()

// la frase segun el % de aciertos
// el orden de los if importa: primero el 100, luego >= 70... si pongo >= 40 primero el 80 entraria ahi
const frase = computed(() => {
  const p = gameStore.precision
  if (p === 100) return '¡Oído absoluto! No se te ha escapado ni una.'
  if (p >= 70) return '¡Gran oído musical! Lo has hecho muy bien.'
  if (p >= 40) return 'No está mal, pero se puede afinar más.'
  return 'Hoy no era tu día… ¡a seguir escuchando música!'
})

// true si he quedado del 1 al 10. lo uso en el template para el v-if de q mensaje sale
const entraEnTop = computed(() => gameStore.posicionRanking <= MAX_RANKING)

// boton volver a jugar: empieza otra partida con el mismo nombre sin volver al formulario
function volverAJugar() {
  gameStore.iniciarPartida(gameStore.nombreJugador)
}
</script>

<template>
  <section class="result-panel" aria-labelledby="result-title">
    <p class="eyebrow">Partida terminada</p>
    <h1 id="result-title">{{ frase }}</h1>
    <p class="result-player">{{ gameStore.nombreJugador }}</p>

    <dl class="stats">
      <div>
        <dt>Puntos</dt>
        <dd>{{ gameStore.puntuacion }}</dd>
      </div>
      <div>
        <dt>Aciertos</dt>
        <dd>{{ gameStore.aciertos }}<span> / {{ gameStore.totalPreguntas }}</span></dd>
      </div>
      <div>
        <dt>Precisión</dt>
        <dd>{{ gameStore.precision }}<span>%</span></dd>
      </div>
      <div>
        <dt>Posición</dt>
        <dd>{{ gameStore.posicionRanking }}º</dd>
      </div>
    </dl>

    <p class="position-note" :class="{ 'is-top': entraEnTop }">
      <template v-if="entraEnTop">
        Has quedado en la posición <strong>{{ gameStore.posicionRanking }}</strong> del ranking.
      </template>
      <template v-else>
        Has quedado en la posición {{ gameStore.posicionRanking }}: tienes que hacerlo mejor para
        entrar entre los diez mejores.
      </template>
      <br />
      <small>
        {{ gameStore.fallos }} fallos · {{ gameStore.sinResponder }} sin responder · tiempo de escucha
        {{ (gameStore.tiempoEscucha / 1000).toFixed(1) }} s
      </small>
    </p>

    <div class="actions">
      <button class="button-primary" type="button" @click="volverAJugar">Volver a jugar</button>
      <RouterLink class="button-ghost" to="/ranking">Ver ranking</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.result-panel { width: min(100%, 680px); padding: clamp(28px, 6vw, 54px); border: 1px solid var(--line); background: var(--surface); }
h1 { margin: 0; font-size: clamp(1.9rem, 4.5vw, 3rem); font-weight: 520; letter-spacing: -.045em; line-height: 1.08; }
.result-player { margin: 12px 0 0; color: var(--text-secondary); }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); margin: 32px 0 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.stats div { padding: 18px 0; }
.stats div + div { padding-left: 18px; border-left: 1px solid var(--line); }
dt { color: var(--text-muted); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; }
dd { margin: 4px 0 0; font-size: 2rem; font-weight: 550; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
dd span { color: var(--text-muted); font-size: 1rem; font-weight: 400; }
.position-note { margin: 22px 0 0; color: var(--text-secondary); line-height: 1.6; }
.position-note.is-top strong { color: var(--accent-soft); }
.position-note small { color: var(--text-muted); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
@media (max-width: 560px) {
  .stats { grid-template-columns: 1fr 1fr; }
  .stats div:nth-child(3) { padding-left: 0; border-left: 0; }
  .stats div:nth-child(n + 3) { border-top: 1px solid var(--line); }
  .actions > * { flex: 1; }
}
</style>
