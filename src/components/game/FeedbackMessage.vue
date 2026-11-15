<script setup>
import { computed } from 'vue'

const props = defineProps({
  estado: { type: String, required: true },
  correcta: { type: String, required: true },
  nombre: { type: String, required: true },
})

const mensaje = computed(() => {
  if (props.estado === 'acierto') {
    return { titulo: `¡Enhorabuena, ${props.nombre}!`, texto: 'Has acertado. +10 puntos.' }
  }
  if (props.estado === 'fallo') {
    return { titulo: '¡Has fallado!', texto: `La correcta era «${props.correcta}». −5 puntos.` }
  }
  return {
    titulo: 'No has contestado a tiempo',
    texto: `La correcta era «${props.correcta}». Tu puntuación no cambia.`,
  }
})
</script>

<template>
  <div class="feedback" :class="`is-${estado}`" role="status">
    <strong>{{ mensaje.titulo }}</strong>
    <span>{{ mensaje.texto }}</span>
  </div>
</template>

<style scoped>
.feedback { display: grid; gap: 2px; padding: 14px 16px; border-left: 3px solid; background: #242424; }
.feedback strong { font-size: 1rem; }
.feedback span { color: var(--text-secondary); font-size: .88rem; }
.is-acierto { border-color: var(--success); }
.is-acierto strong { color: #8fd4ae; }
.is-fallo { border-color: var(--error); }
.is-fallo strong { color: #f0a0a0; }
.is-tiempo { border-color: #c9a45c; }
.is-tiempo strong { color: #e3c47f; }
</style>
