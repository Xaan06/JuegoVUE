<template>
  <nav class="main-nav" aria-label="Navegación principal">
    <RouterLink to="/">Inicio</RouterLink>
    <RouterLink to="/concurso">Concurso</RouterLink>
    <RouterLink to="/ranking">Ranking</RouterLink>
  </nav>
</template>

<style scoped>
.main-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.main-nav a {
  position: relative;
  padding: 9px 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 160ms ease;
}

.main-nav a:hover,
.main-nav a.router-link-exact-active {
  color: var(--text-primary);
}

.main-nav a.router-link-exact-active::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  background: var(--accent);
  content: '';
}

@media (max-width: 420px) {
  .main-nav { width: 100%; justify-content: space-between; gap: 12px; }
  .main-nav a { font-size: 0.84rem; }
}
</style>
