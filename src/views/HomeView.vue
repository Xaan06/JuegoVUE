<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="home-page">
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> Un concurso de oído musical</p>
        <h1 id="home-title">¿Reconoces una canción en <em>cinco segundos?</em></h1>
        <p class="hero-description">
          Escucha fragmentos breves, elige la respuesta y descubre cuántos aciertos puedes sumar.
          Cada partida trae una selección distinta.
        </p>
        <div class="hero-actions">
          <RouterLink class="button-primary" to="/concurso">Participar</RouterLink>
          <a class="text-link" href="#reglas">Ver las reglas <span aria-hidden="true">↓</span></a>
        </div>
      </div>

      <aside class="hero-aside" aria-label="Resumen del concurso">
        <p class="aside-label">Una partida</p>
        <p class="aside-number">10<span> preguntas</span></p>
        <div class="aside-divider"></div>
        <p class="aside-detail">20 canciones en el repertorio</p>
        <p class="aside-detail">5 segundos para reconocer cada tema</p>
      </aside>
    </section>

    <section id="reglas" class="rules-section" aria-labelledby="rules-title">
      <div class="section-heading">
        <p class="eyebrow">Cómo se juega</p>
        <h2 id="rules-title">Reglas claras. Oído atento.</h2>
      </div>

      <div class="rules-grid">
        <article class="rule-item">
          <span class="rule-index">01</span>
          <div>
            <h3>Escucha</h3>
            <p>Suena un fragmento de cinco segundos de una canción.</p>
          </div>
        </article>
        <article class="rule-item">
          <span class="rule-index">02</span>
          <div>
            <h3>Responde</h3>
            <p>Elige una de las cuatro opciones antes de que termine el tiempo.</p>
          </div>
        </article>
        <article class="rule-item">
          <span class="rule-index">03</span>
          <div>
            <h3>Suma puntos</h3>
            <p><strong>+10</strong> por acierto, <strong>−5</strong> por fallo y <strong>0</strong> si se acaba el tiempo.</p>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page { padding: 0 0 76px; }
.hero { min-height: 470px; display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(220px, .7fr); align-items: center; gap: clamp(36px, 8vw, 110px); padding: 72px 0 82px; }
.hero-copy { max-width: 680px; }
.eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; color: var(--text-muted); font-size: .76rem; font-weight: 700; letter-spacing: .11em; text-transform: uppercase; }
.status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
h1 { max-width: 720px; margin: 0; font-size: clamp(2.7rem, 6vw, 5.2rem); font-weight: 550; letter-spacing: -.055em; line-height: 1.02; }
h1 em { color: #c97579; font-style: normal; }
.hero-description { max-width: 540px; margin: 24px 0 0; color: var(--text-secondary); font-size: 1.05rem; line-height: 1.7; }
.hero-actions { display: flex; align-items: center; gap: 25px; margin-top: 32px; }
.button-primary { display: inline-flex; min-height: 48px; align-items: center; justify-content: center; padding: 0 22px; border: 1px solid var(--accent); border-radius: 5px; background: var(--accent); color: #fff; font-size: .92rem; font-weight: 700; text-decoration: none; transition: background 160ms ease, border-color 160ms ease; }
.button-primary:hover { border-color: var(--accent-hover); background: var(--accent-hover); }
.text-link { color: var(--text-secondary); font-size: .9rem; text-decoration: none; }
.text-link:hover { color: var(--text-primary); }
.text-link span { margin-left: 5px; color: #c97579; }
.hero-aside { padding: 26px 0 26px 28px; border-left: 1px solid var(--line); }
.aside-label { margin: 0 0 12px; color: var(--text-muted); font-size: .77rem; letter-spacing: .09em; text-transform: uppercase; }
.aside-number { margin: 0; font-size: 3.1rem; font-weight: 500; letter-spacing: -.05em; line-height: 1; }
.aside-number span { color: var(--text-muted); font-size: .95rem; font-weight: 400; letter-spacing: 0; }
.aside-divider { height: 1px; margin: 24px 0 18px; background: var(--line); }
.aside-detail { margin: 10px 0; color: var(--text-secondary); font-size: .9rem; }
.rules-section { padding-top: 28px; border-top: 1px solid var(--line); }
.section-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; margin-bottom: 28px; }
.section-heading .eyebrow { margin: 0; }
h2 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.7rem); font-weight: 500; letter-spacing: -.025em; }
.rules-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.rule-item { display: grid; grid-template-columns: 34px 1fr; gap: 16px; padding: 24px 22px 26px 0; }
.rule-item + .rule-item { padding-left: 22px; border-left: 1px solid var(--line); }
.rule-index { color: #c97579; font-size: .78rem; font-weight: 700; }
h3 { margin: 0 0 7px; font-size: .98rem; font-weight: 650; }
.rule-item p { max-width: 260px; margin: 0; color: var(--text-muted); font-size: .88rem; line-height: 1.6; }
.rule-item strong { color: var(--text-primary); font-weight: 700; }
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; gap: 36px; padding: 60px 0; }
  .hero-aside { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; padding: 18px 0 0; border-top: 1px solid var(--line); border-left: 0; }
  .aside-label, .aside-number, .aside-divider { grid-column: 1 / -1; }
  .aside-divider { margin: 12px 0; }
  .aside-detail { margin: 0; }
  .rules-grid { grid-template-columns: 1fr; }
  .rule-item, .rule-item + .rule-item { padding: 19px 0; border-left: 0; }
  .rule-item + .rule-item { border-top: 1px solid var(--line); }
}
@media (max-width: 480px) {
  .home-page { padding-bottom: 48px; }
  .hero { min-height: auto; padding: 50px 0 56px; }
  .hero-actions { align-items: flex-start; flex-direction: column; gap: 18px; }
  .section-heading { align-items: flex-start; flex-direction: column; }
}
</style>
