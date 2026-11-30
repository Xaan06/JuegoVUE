<script setup>
import { computed } from 'vue'

// el mensaje q sale despues de responder (acierto, fallo o tiempo)

// me lo pasa gameplay por props
const props = defineProps({
  estado: { type: String, required: true }, // 'acierto' | 'fallo' | 'tiempo'
  correcta: { type: String, required: true }, // para decir cual era la buena
  nombre: { type: String, required: true }, // para felicitar con el nombre
})

// elige el titulo y el texto segun el estado
// devuelve un objeto con las dos cosas y en el template uso mensaje.titulo y mensaje.texto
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
