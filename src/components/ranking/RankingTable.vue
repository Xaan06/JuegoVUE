<script setup>
// la tabla del ranking. solo pinta lo q le pasan, no sabe nada de pinia ni de localStorage

// me lo pasa rankingview por props
defineProps({
  entradas: { type: Array, required: true }, // la lista de jugadores ya ordenada
  idDestacado: { type: String, default: null }, // id de mi ultima partida para resaltarla
})

// iconos del podio, la clave es la posicion. si la posicion no esta aqui sale el numero (v-else)
const iconos = { 1: '👑', 2: '🥈', 3: '🥉' }
// lo q lee un lector de pantalla en vez del emoji
const etiquetas = { 1: 'Corona de oro', 2: 'Medalla de plata', 3: 'Medalla de bronce' }

// pasa la fecha guardada (formato raro tipo 2026-11-15T20:03:00Z) a algo legible: 15/11/2026, 21:03
function formatearFecha(iso) {
  return new Date(iso).toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <div class="table-wrap">
    <table class="ranking-table">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Jugador</th>
          <th scope="col" class="num">Puntos</th>
          <th scope="col" class="num">Precisión</th>
          <th scope="col" class="num hide-sm">Escucha</th>
          <th scope="col" class="hide-sm">Fecha</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(entrada, index) in entradas"
          :key="entrada.id"
          :class="{ 'is-current': entrada.id === idDestacado, [`is-podium-${index + 1}`]: index < 3 }"
        >
          <td class="position">
            <span v-if="iconos[index + 1]" class="medal" role="img" :aria-label="etiquetas[index + 1]">
              {{ iconos[index + 1] }}
            </span>
            <span v-else>{{ index + 1 }}</span>
          </td>
          <td class="player">
            {{ entrada.nombre }}
            <span v-if="entrada.id === idDestacado" class="you-tag">Tú</span>
            <small class="show-sm">{{ formatearFecha(entrada.fecha) }}</small>
          </td>
          <td class="num points">{{ entrada.puntos }}</td>
          <td class="num">{{ entrada.precision }}%</td>
          <td class="num hide-sm">{{ entrada.tiempoEscucha.toFixed(1) }} s</td>
          <td class="hide-sm date">{{ formatearFecha(entrada.fecha) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-wrap { overflow-x: auto; }
.ranking-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th { padding: 14px 12px; color: var(--text-muted); font-size: .7rem; font-weight: 700; letter-spacing: .1em; text-align: left; text-transform: uppercase; border-bottom: 1px solid var(--line); }
td { padding: 15px 12px; border-bottom: 1px solid var(--line); color: var(--text-secondary); }
.num { text-align: right; }
.position { width: 56px; color: var(--text-muted); font-weight: 700; }
.medal { font-size: 1.35rem; line-height: 1; }
.player { color: var(--text-primary); font-weight: 600; overflow-wrap: anywhere; }
.points { color: var(--text-primary); font-size: 1.1rem; font-weight: 700; }
.date { font-size: .85rem; white-space: nowrap; }
.is-podium-1 .player { color: #e9c46a; }
.is-current td { background: rgb(168 60 66 / 18%); }
.is-current td:first-child { box-shadow: inset 3px 0 0 var(--accent); }
.you-tag { margin-left: 8px; padding: 2px 7px; border-radius: 999px; background: var(--accent); color: #fff; font-size: .68rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; vertical-align: middle; }
.show-sm { display: none; }
@media (max-width: 620px) {
  .hide-sm { display: none; }
  .show-sm { display: block; margin-top: 2px; color: var(--text-muted); font-size: .75rem; font-weight: 400; }
  th, td { padding: 12px 8px; }
}
</style>
