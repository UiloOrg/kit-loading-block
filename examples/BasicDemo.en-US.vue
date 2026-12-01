<script setup lang="ts">
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const open = ref(false);
const inlineOpen = ref(false);
const customOpen = ref(false);
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic block</h3>
      <button type="button" @click="open = !open">Toggle block</button>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">lg size and delay</h3>
      <ULoadingBlock
        v-model:open="open"
        spinner-size="lg"
        text="Processing…"
        :delay="120"
        :min-duration="300"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inline block</h3>
      <button type="button" @click="inlineOpen = !inlineOpen">Toggle inline block</button>
      <div class="demo-inline">
        <p class="demo-inline__content">Local content area</p>
        <ULoadingBlock v-model:open="inlineOpen" inline text="Processing…" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom indicator</h3>
      <button type="button" @click="customOpen = !customOpen">Toggle custom loading</button>
      <ULoadingBlock v-model:open="customOpen" label="Custom loading">
        <template #spinner>
          <span class="demo-spinner" aria-hidden="true">…</span>
        </template>
      </ULoadingBlock>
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

.demo-inline {
  position: relative;
  width: 100%;
  min-height: 120px;
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
}

.demo-inline__content {
  margin: 0;
  color: var(--uilo-color-text-secondary);
}

.demo-spinner {
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-16);
}
</style>
