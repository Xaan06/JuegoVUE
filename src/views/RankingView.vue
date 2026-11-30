<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useRankingStore } from '../stores/ranking'
import RankingTable from '../components/ranking/RankingTable.vue'

// vista del ranking: saca los datos del store y se los pasa a rankingtable por props

const rankingStore = useRankingStore()

// si no hay nadie en el ranking enseño el mensaje de "la primera cancion esta esperando"
const hayPuntuaciones = computed(() => rankingStore.entradas.length > 0)

// true si he jugado en esta visita (si no, no saco ningun aviso)
const haJugado = computed(() => rankingStore.ultimoId !== null)

// true si mi ultima partida esta en la lista de las 10
// some devuelve true si alguno de la lista cumple la condicion
const estaEnTop = computed(() =>
  rankingStore.entradas.some((entrada) => entrada.id === rankingStore.ultimoId),
)
</script>

<template>
  <main class="ranking-page">
    <header class="ranking-heading">
      <div>
        <p class="eyebrow">Clasificación</p>
        <h1>Los mejores oídos.</h1>
      </div>
      <p class="ranking-meta">TOP 10 <span>·</span> PUNTUACIÓN Y PRECISIÓN</p>
    </header>

    <section v-if="!hayPuntuaciones" class="empty-state" aria-labelledby="empty-title">
      <div class="empty-rule" aria-hidden="true"></div>
      <p class="empty-index">AÚN NO HAY RESULTADOS</p>
      <h2 id="empty-title">La primera canción<br />está esperando.</h2>
      <p class="empty-copy">
        Participa en el concurso y tu puntuación podrá aparecer entre las diez mejores.
      </p>
      <RouterLink class="button-primary" to="/concurso">Jugar primera partida</RouterLink>
    </section>

    <section v-else class="ranking-content" aria-label="Tabla de clasificación">
      <p v-if="haJugado && estaEnTop" class="player-note is-top">
        ¡Tu última partida está en el top 10! La tienes resaltada en la tabla.
      </p>
      <p v-else-if="haJugado" class="player-note">
        Tu última partida quedó en la posición {{ rankingStore.ultimaPosicion }}. Tienes que hacerlo
        mejor para entrar entre los diez mejores.
        <RouterLink to="/concurso">Inténtalo otra vez →</RouterLink>
      </p>

      <RankingTable :entradas="rankingStore.entradas" :id-destacado="rankingStore.ultimoId" />
    </section>

    <p class="ranking-footnote">En caso de empate, decide el menor tiempo total de escucha.</p>
  </main>
</template>

<style scoped>
.ranking-page { min-height: 620px; display: flex; flex-direction: column; padding: 58px 0 44px; }
.ranking-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; padding-bottom: 22px; border-bottom: 1px solid var(--line); }
.eyebrow { margin: 0 0 9px; }
h1 { margin: 0; font-size: clamp(2.2rem, 5vw, 3.5rem); font-weight: 520; letter-spacing: -.05em; line-height: 1.05; }
.ranking-meta { margin: 0 0 3px; color: var(--text-muted); font-size: .68rem; font-weight: 700; letter-spacing: .1em; }
.ranking-meta span { color: #c97579; padding: 0 3px; }
.empty-state { width: min(100%, 560px); margin: 0 auto; padding: 92px 20px 76px; text-align: center; }
.empty-rule { width: 35px; height: 2px; margin: 0 auto 22px; background: var(--accent); }
.empty-index { margin: 0 0 16px; color: var(--text-muted); font-size: .7rem; font-weight: 700; letter-spacing: .12em; }
h2 { margin: 0; font-size: clamp(2rem, 4vw, 3rem); font-weight: 500; letter-spacing: -.045em; line-height: 1.1; }
.empty-copy { max-width: 380px; margin: 17px auto 25px; color: var(--text-secondary); line-height: 1.65; }
.ranking-content { flex: 1; padding: 24px 0 32px; }
.player-note { margin: 0 0 18px; padding: 12px 16px; border-left: 3px solid #c9a45c; background: var(--surface); color: var(--text-secondary); font-size: .9rem; }
.player-note.is-top { border-color: var(--success); }
.player-note a { color: var(--accent-soft); font-weight: 650; text-decoration: none; white-space: nowrap; }
.ranking-footnote { margin: auto 0 0; padding-top: 17px; border-top: 1px solid var(--line); color: var(--text-muted); font-size: .8rem; text-align: right; }
@media (max-width: 620px) {
  .ranking-page { min-height: 560px; padding: 44px 0 32px; }
  .ranking-heading { align-items: flex-start; flex-direction: column; gap: 14px; }
  .empty-state { padding: 72px 10px 62px; }
  .ranking-footnote { text-align: left; }
}
</style>
