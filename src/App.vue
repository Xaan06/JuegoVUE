<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppNav from './components/layout/AppNav.vue'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink class="brand" to="/" aria-label="Reto musical, ir al inicio">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>RETO MUSICAL</span>
      </RouterLink>
      <AppNav />
    </header>

    <RouterView />

    <footer class="site-footer">
      <span>RETO MUSICAL</span>
      <span>Escucha con atención.</span>
    </footer>
  </div>
</template>

<style>
.app-shell {
  width: min(100% - 48px, 1120px);
  min-height: 100vh;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.site-header {
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: var(--text-primary);
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-decoration: none;
}

.brand-mark {
  width: 11px;
  height: 11px;
  border: 2px solid var(--accent);
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px var(--bg), inset 0 0 0 4px var(--accent);
}

.site-footer {
  margin-top: auto;
  min-height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-top: 1px solid var(--line);
  color: var(--text-muted);
  font-size: 0.75rem;
}

.site-footer span:first-child {
  color: var(--text-secondary);
  font-weight: 700;
  letter-spacing: 0.1em;
}

@media (max-width: 620px) {
  .app-shell { width: min(100% - 32px, 1120px); }
  .site-header { align-items: flex-start; flex-direction: column; justify-content: center; gap: 16px; padding: 18px 0; }
  .site-footer { align-items: flex-start; flex-direction: column; justify-content: center; padding: 14px 0; }
}
</style>
