<script setup>
import { ref } from 'vue'
import { useGameStore } from '../../stores/game'

// el formulario del nombre antes de empezar

const gameStore = useGameStore()

// lo q escribes en el input, esta conectado con v-model
// empieza con el nombre de antes por si ya habias jugado
const nombre = ref(gameStore.nombreJugador)

// al darle a comenzar (o enter): si el nombre no esta vacio empieza la partida
// iniciarPartida cambia la fase a 'jugando' y contestview cambia este componente por gameplay
// el if es doble proteccion porque el boton ya esta bloqueado con :disabled si esta vacio
function comenzarPartida() {
  if (!nombre.value.trim()) return
  gameStore.iniciarPartida(nombre.value)
}
</script>

<template>
  <section class="entry-panel" aria-labelledby="contest-title">
    <p class="eyebrow">Antes de empezar</p>
    <h1 id="contest-title">Ponle nombre a tu partida.</h1>
    <p class="intro">
      Diez preguntas, fragmentos breves y cuatro posibles respuestas. El repertorio cambia en cada
      partida.
    </p>

    
    <form class="entry-form" @submit.prevent="comenzarPartida">
      <label for="player-name">Nombre del jugador</label>
      <input
        id="player-name"
        v-model="nombre"
        type="text"
        placeholder="Por ejemplo, Julen"
        autocomplete="given-name"
        maxlength="24"
        required
      />
      <button class="button-primary" type="submit" :disabled="!nombre.trim()">
        Comenzar partida
      </button>
    </form>

    <p v-if="nombre.trim()" class="name-preview">
      Jugarás como <strong>{{ nombre.trim() }}</strong>
    </p>

    <div class="entry-note">
      <span class="note-line" aria-hidden="true"></span>
      <p>
        Una respuesta correcta suma 10 puntos. Un fallo resta 5. Si se acaba el tiempo, no sumas ni
        restas.
      </p>
    </div>
  </section>
</template>

<style scoped>
.entry-panel { width: min(100%, 600px); padding: clamp(28px, 6vw, 54px); border: 1px solid var(--line); background: var(--surface); }
h1 { max-width: 480px; margin: 0; font-size: clamp(2.2rem, 5vw, 3.6rem); font-weight: 520; letter-spacing: -.05em; line-height: 1.05; }
.intro { max-width: 450px; margin: 19px 0 32px; color: var(--text-secondary); line-height: 1.7; }
.entry-form { display: grid; gap: 10px; }
label { color: var(--text-secondary); font-size: .84rem; font-weight: 650; }
input { width: 100%; min-height: 50px; padding: 0 14px; border: 1px solid #514d4a; border-radius: 4px; background: #222; color: var(--text-primary); font-size: .95rem; }
input::placeholder { color: #807a75; }
input:focus { border-color: var(--accent-soft); }
.button-primary { margin-top: 8px; }
.name-preview { margin: 17px 0 0; color: var(--text-muted); font-size: .88rem; }
.name-preview strong { color: var(--text-primary); font-weight: 650; }
.entry-note { display: flex; align-items: flex-start; gap: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid var(--line); }
.note-line { width: 3px; min-height: 34px; flex: 0 0 3px; background: var(--accent); }
.entry-note p { margin: 0; color: var(--text-muted); font-size: .82rem; line-height: 1.6; }
@media (max-width: 520px) {
  .entry-panel { padding: 28px 22px; }
  .button-primary { width: 100%; }
}
</style>
