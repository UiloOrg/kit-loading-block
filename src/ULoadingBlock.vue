<script setup lang="ts">
import { ref, watch } from 'vue';

import type { Props, Emits } from './loading.types';

const props = withDefaults(defineProps<Props>(), { spinnerSize: 'md' });
const emit = defineEmits<Emits>();
const visible = ref(false);

watch(
  () => props.open,
  (open) => {
    visible.value = Boolean(open);
    if (!open) emit('closed');
  },
  { immediate: true },
);
</script>

<template>
  <div v-if="visible" class="u-loading-block" role="status" aria-live="polite" aria-busy="true">
    <span
      class="u-loading-block__spinner"
      :class="`u-loading-block__spinner--${spinnerSize}`"
      aria-hidden="true"
    />
    <span v-if="text" class="u-loading-block__text">{{ text }}</span>
  </div>
</template>

<style scoped>
.u-loading-block {
  display: inline-flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  align-items: center;
  justify-content: center;
  min-width: 96px;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-inverse);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  background: rgb(0 0 0 / 72%);
  border-radius: var(--uilo-radius-md);
}

.u-loading-block__spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgb(255 255 255 / 30%);
  border-top-color: var(--uilo-color-text-inverse);
  border-radius: var(--uilo-radius-full);
  animation: u-loading-block-spin 0.8s linear infinite;
}

.u-loading-block__spinner--sm {
  transform: scale(0.75);
}

.u-loading-block__spinner--lg {
  transform: scale(1.25);
}

@keyframes u-loading-block-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-loading-block__spinner {
    animation: none;
  }
}
</style>
