<template>
  <footer class="ur-footer">
    <div class="ur-container ur-footer__inner">
      <p class="ur-text-muted">
        UniRoom — housing for University of Bologna students in Bologna & nearby.
      </p>
      <nav class="ur-footer__links">
        <RouterLink to="/browse">Browse</RouterLink>
        <RouterLink :to="{ name: 'register' }">Sign up</RouterLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.ur-footer {
  margin-top: auto;
  padding: 2rem 0;
  border-top: 1px solid var(--p-content-border-color);
}

.ur-footer__inner {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
}

.ur-footer__links {
  display: flex;
  gap: 1rem;
}
</style>
