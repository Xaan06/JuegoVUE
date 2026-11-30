<script setup>
import { computed } from 'vue'

// el reproductor q se ve (onda, segundos y barra). no reproduce nada, solo lo dibuja
// el sonido de verdad lo lleva useAudioClip

// todo le llega de gameplay por props
const props = defineProps({
  estado: { type: String, required: true }, // 'cargando' | 'sonando' | 'parado' | 'error'
  tiempoRestante: { type: Number, required: true },
  duracion: { type: Number, default: 5 },
})

// el texto q sale arriba segun el estado del audio
const textoEstado = computed(() => {
  if (props.estado === 'cargando') return 'Cargando fragmento…'
  if (props.estado === 'sonando') return 'Sonando…'
  if (props.estado === 'error') return 'No se pudo cargar el audio: responde igualmente'
  return 'Fragmento terminado'
})

// los segundos en formato reloj, 4.3 -> "0:05" (ceil redondea hacia arriba)
const segundos = computed(() => `0:0${Math.ceil(props.tiempoRestante)}`)

// cuanto ocupa la barra roja, 2.5 de 5 = 50%
const porcentaje = computed(() => (props.tiempoRestante / props.duracion) * 100)
</script>

<template>
  <div class="audio-display" :class="`is-${estado}`" aria-label="Reproductor del fragmento musical">
    <span class="audio-status" aria-live="polite">{{ textoEstado }}</span>
    <span class="audio-time">{{ segundos }}</span>
    <div class="waveform" aria-hidden="true">
      <i v-for="n in 32" :key="n" :style="{ animationDelay: `${(n % 7) * 90}ms` }"></i>
    </div>
    <div class="timer-track" aria-hidden="true">
      <span :style="{ width: `${porcentaje}%` }"></span>
    </div>
  </div>
</template>

<style scoped>
.audio-display { min-height: 114px; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 10px 20px; margin: 27px 0 32px; padding: 18px 20px; border: 1px solid var(--line); background: #242424; }
.audio-status { color: var(--text-secondary); font-size: .8rem; }
.is-error .audio-status { color: var(--error); }
.audio-time { color: var(--text-primary); font-size: .9rem; font-weight: 650; font-variant-numeric: tabular-nums; }
.waveform { height: 36px; display: flex; align-items: center; gap: 4px; grid-column: 1 / -1; }
.waveform i { width: 3px; height: 30%; background: #827a75; transform-origin: center; }
.waveform i:nth-child(3n) { height: 72%; }
.waveform i:nth-child(4n) { height: 48%; }
.waveform i:nth-child(5n) { height: 92%; }
.waveform i:nth-child(7n) { height: 58%; }
.is-sonando .waveform i { background: var(--accent-soft); animation: pulse 700ms ease-in-out infinite alternate; }
.timer-track { grid-column: 1 / -1; height: 3px; background: #494542; overflow: hidden; }
.timer-track span { display: block; height: 100%; background: var(--accent); transition: width 100ms linear; }
@keyframes pulse { from { transform: scaleY(.45); } to { transform: scaleY(1); } }
@media (prefers-reduced-motion: reduce) { .is-sonando .waveform i { animation: none; } }
@media (max-width: 520px) { .audio-display { margin: 22px 0 26px; padding: 15px; } }
</style>
