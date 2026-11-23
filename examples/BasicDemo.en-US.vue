<script setup lang="ts">
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const open = ref(false);
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">Block</h3>
      <button type="button" @click="open = !open">Toggle block</button>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">lg size</h3>
      <ULoadingBlock v-model:open="open" spinner-size="lg" text="Processing…" />
    </section>
  </div>
</template>

<style scoped>
.demo-loading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
}

.demo-loading button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
