<script lang="ts">
/** 居中加载块属性。
 * @en Loading block props. */
export interface Props {
  /** 是否显示。
   * @en Whether the block is visible. */
  open?: boolean;
  /** 文案。
   * @en Text. */
  text?: string;
  /**
   * 指示尺寸。
   * @default 'md'
   * @en Spinner size.
   */
  spinnerSize?: 'sm' | 'md' | 'lg';
}

/** 加载块事件。
 * @en Loading block events. */
export interface Emits {
  /** 打开状态变化。
   * @en Emitted when the open state changes. */
  'update:open': [open: boolean];
  /** 离场完成。
   * @en Emitted when leaving finishes. */
  closed: [];
}
</script>

<script setup lang="ts">
import { useZIndex } from '@uilo/kit-overlay';
import { computed, ref, watch } from 'vue';

const props = withDefaults(defineProps<Props>(), { spinnerSize: 'md' });
const emit = defineEmits<Emits>();
const visible = ref(false);
const zIndex = useZIndex(
  'feedback',
  computed(() => visible.value),
);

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
  <div
    v-if="visible"
    class="u-loading-block"
    :style="zIndex === undefined ? undefined : { zIndex }"
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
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
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: var(--uilo-z-feedback, 4000);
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
  transform: translate(-50%, -50%);
  pointer-events: none;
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
  width: 18px;
  height: 18px;
  border-width: 2px;
}

.u-loading-block__spinner--lg {
  width: 30px;
  height: 30px;
  border-width: 4px;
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
