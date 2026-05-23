<script setup lang="ts">
import AppPage from '@/components/common/AppPage.vue'
</script>

<template>
  <AppPage title="Terms and Conditions" description="Last updated: placeholder — replace with your legal text.">
    <article class="ur-legal-doc">
      <p class="ur-text-muted">
        This page is a placeholder. Paste your Terms and Conditions content below when ready.
      </p>

      <section>
        <h2>1. Acceptance of terms</h2>
        <p>
          By using Uniroom, you agree to these terms. Replace this section with your full terms of use.
        </p>
      </section>

      <section>
        <h2>2. Platform role</h2>
        <p>
          Uniroom is a passive hosting platform for student housing listings. We do not verify listings
          or act as a landlord, agent, or payment intermediary.
        </p>
      </section>

      <section>
        <h2>3. User responsibilities</h2>
        <p>
          Users are responsible for the accuracy of their listings and for complying with applicable
          rental and subletting laws.
        </p>
      </section>
    </article>
  </AppPage>
</template>

<style scoped lang="scss">
.ur-legal-doc {
  max-width: 42rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  line-height: 1.6;

  h2 {
    margin: 0 0 0.5rem;
    font-size: 1.125rem;
  }

  p {
    margin: 0;
  }

  section {
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--p-content-border-color);
  }
}
</style>
