<script setup>
// un boton de respuesta (hay 4, los crea gameplay con v-for)
// los datos le llegan del padre con props y cuando lo pulsas avisa al padre con un emit
// el boton NO decide si has acertado, eso lo hace el padre/store

// props = lo q me pasa gameplay
const props = defineProps({
  texto: { type: String, required: true }, // el texto de la respuesta
  numero: { type: Number, required: true }, // 1, 2, 3 o 4
  estado: { type: String, default: 'normal' }, // 'normal' | 'correcta' | 'incorrecta' | 'apagada' -> el color
  deshabilitada: { type: Boolean, default: false }, // si se puede pulsar o no
})

// los eventos q puede mandar este componente al padre
const emit = defineEmits(['elegir'])

// al hacer click manda el evento 'elegir' con el texto
// en gameplay esto llega a elegirRespuesta(texto) por el @elegir
function pulsar() {
  emit('elegir', props.texto)
}
</script>

<template>
  <button
    class="answer-option"
    :class="`is-${estado}`"
    type="button"
    :disabled="deshabilitada"
    @click="pulsar"
  >
    <span class="answer-index">0{{ numero }}</span>
    <span class="answer-text">{{ texto }}</span>
    <span v-if="estado === 'correcta'" class="answer-mark" aria-label="Correcta">✓</span>
    <span v-else-if="estado === 'incorrecta'" class="answer-mark" aria-label="Incorrecta">✕</span>
  </button>
</template>

<style scoped>
.answer-option { width: 100%; min-height: 58px; display: flex; align-items: center; gap: 14px; padding: 12px 15px; border: 1px solid #494542; border-radius: 4px; background: transparent; color: var(--text-primary); text-align: left; transition: border-color 150ms ease, background 150ms ease, opacity 150ms ease; }
.answer-option:hover:not(:disabled) { border-color: var(--accent-soft); background: rgb(168 60 66 / 8%); }
.answer-option:disabled { cursor: default; }
.answer-index { color: var(--text-muted); font-size: .7rem; font-variant-numeric: tabular-nums; }
.answer-text { flex: 1; }
.answer-mark { font-weight: 800; }
.is-correcta { border-color: var(--success); background: rgb(77 155 115 / 22%); }
.is-correcta .answer-mark, .is-correcta .answer-index { color: #8fd4ae; }
.is-incorrecta { border-color: var(--error); background: rgb(198 91 91 / 22%); }
.is-incorrecta .answer-mark, .is-incorrecta .answer-index { color: #f0a0a0; }
.is-apagada { opacity: .45; }
</style>
