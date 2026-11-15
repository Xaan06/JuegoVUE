<script setup>
import { onBeforeUnmount } from 'vue'
import { useGameStore } from '../stores/game'
import PlayerForm from '../components/game/PlayerForm.vue'
import GamePlay from '../components/game/GamePlay.vue'
import GameResult from '../components/game/GameResult.vue'

const gameStore = useGameStore()

onBeforeUnmount(() => gameStore.reiniciar())
</script>

<template>
  <main class="contest-page">
    
    <PlayerForm v-if="gameStore.fase === 'inicio'" />
    <GamePlay v-else-if="gameStore.fase === 'jugando'" />
    <GameResult v-else />

    <p class="page-caption">CONCURSO <span>·</span> 10 PREGUNTAS</p>
  </main>
</template>

<style scoped>
.contest-page { min-height: 620px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 48px 0 34px; }
.page-caption { margin: 24px 0 0; color: var(--text-muted); font-size: .7rem; font-weight: 700; letter-spacing: .12em; }
.page-caption span { padding: 0 5px; color: var(--accent-soft); }
@media (max-width: 520px) { .contest-page { min-height: 560px; padding: 24px 0; } }
</style>
