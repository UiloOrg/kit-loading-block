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
  /**
   * 延迟显示的毫秒数，避免闪烁。
   * @default 0
   * @en Delay in milliseconds to avoid flicker.
   */
  delay?: number;
  /**
   * 最短展示毫秒数，避免闪断。
   * @default 0
   * @en Minimum visible duration in milliseconds.
   */
  minDuration?: number;
  /** 加载块背景色。
   * @en Block background. */
  background?: string;
  /**
   * 是否内联渲染，使用绝对定位铺满最近的定位父级。
   * @default false
   * @en Render inline, absolutely filling the nearest positioned ancestor.
   */
  inline?: boolean;
  /**
   * 无文案时的可访问名称。
   * @default 'Loading'
   * @en Accessible name when no text is provided.
   */
  label?: string;
}

/** 加载块插槽。
 * @en Loading block slots. */
export interface Slots {
  /** 自定义加载指示。
   * @en Custom loading indicator. */
  spinner: () => unknown;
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
import { computed, onBeforeUnmount, ref, watch } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  spinnerSize: 'md',
  delay: 0,
  minDuration: 0,
  background: '',
  inline: false,
  label: 'Loading',
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();
const visible = ref(false);
let showTimer: ReturnType<typeof setTimeout> | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;
let shownAt = 0;

const clearTimers = (): void => {
  if (showTimer) clearTimeout(showTimer);
  if (hideTimer) clearTimeout(hideTimer);
  showTimer = null;
  hideTimer = null;
};

const show = (): void => {
  visible.value = true;
  shownAt = Date.now();
};

const hide = (): void => {
  visible.value = false;
  emit('closed');
};

watch(
  () => props.open,
  (open) => {
    clearTimers();
    if (open) {
      if (props.delay > 0) showTimer = setTimeout(show, props.delay);
      else show();
      return;
    }
    if (!visible.value) {
      emit('closed');
      return;
    }
    const remaining = props.minDuration - (Date.now() - shownAt);
    if (remaining > 0) hideTimer = setTimeout(hide, remaining);
    else hide();
  },
  { immediate: true },
);

const zIndex = useZIndex(
  'feedback',
  computed(() => visible.value),
);
const blockStyle = computed<Record<string, string | number> | undefined>(() => {
  const style: Record<string, string | number> = {};
  if (props.background) style.background = props.background;
  if (zIndex.value !== undefined) style.zIndex = zIndex.value;
  return Object.keys(style).length > 0 ? style : undefined;
});

onBeforeUnmount(clearTimers);
</script>

<template>
  <div
    v-if="visible"
    class="u-loading-block"
    :class="{ 'is-inline': inline }"
    :style="blockStyle"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :aria-label="text ? undefined : label"
  >
    <span
      class="u-loading-block__spinner"
      :class="[
        `u-loading-block__spinner--${spinnerSize}`,
        { 'has-custom-spinner': $slots.spinner },
      ]"
      aria-hidden="true"
    >
      <slot name="spinner" />
    </span>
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

.u-loading-block.is-inline {
  position: absolute;
  z-index: 1;
}

.u-loading-block__spinner.has-custom-spinner {
  width: auto;
  height: auto;
  border: 0;
  animation: none;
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
