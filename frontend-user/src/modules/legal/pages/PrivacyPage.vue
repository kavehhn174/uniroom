<script setup lang="ts">
import AppPage from '@/components/common/AppPage.vue'
</script>

<template>
  <AppPage title="Privacy Policy" description="Last updated: placeholder — replace with your legal text.">
    <article class="ur-legal-doc">
      <p class="ur-text-muted">
        This page is a placeholder. Paste your Privacy Policy content below when ready.
      </p>

      <section>
        <h2>1. Data we collect</h2>
        <p>
          Describe what personal data you collect (account details, listings, usage logs, etc.) when your
          policy is finalized.
        </p>
      </section>

      <section>
        <h2>2. How we use data</h2>
        <p>
          Explain purposes such as providing the service, security, and communication with users.
        </p>
      </section>

      <section>
        <h2>3. Your rights (GDPR)</h2>
        <p>
          Users may request access, correction, or deletion of their data. Account deletion is available
          from account settings.
        </p>
      </section>

      <section>
        <h2>4. Contact</h2>
        <p>Add your data protection contact email or address here.</p>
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
