<script setup>
import { useGameStore } from '../../stores/game'

// barra de arriba con el nombre y los puntos
// no tiene props, lo lee todo del store: esto es lo de hermanos con pinia
// gameplay cambia los puntos en el store y aqui se ven al momento

const gameStore = useGameStore()
</script>

<template>
  <div class="game-toolbar">
    <div>
      <p class="eyebrow">Partida en curso</p>
      <p class="player-label">{{ gameStore.nombreJugador }}</p>
    </div>
    <div class="score-block">
      <span>Puntuación</span>
      <strong :class="{ negative: gameStore.puntuacion < 0 }">{{ gameStore.puntuacion }}</strong>
    </div>
  </div>
</template>

<style scoped>
.game-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-bottom: 22px; border-bottom: 1px solid var(--line); }
.eyebrow { margin-bottom: 4px; }
.player-label { margin: 0; color: var(--text-primary); font-size: 1.05rem; font-weight: 650; overflow-wrap: anywhere; }
.score-block { display: grid; gap: 2px; text-align: right; }
.score-block span { color: var(--text-muted); font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; }
.score-block strong { color: var(--text-primary); font-size: 1.5rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.score-block strong.negative { color: var(--error); }
</style>
