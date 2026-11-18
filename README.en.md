# ULoadingBlock Loading block

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions.

- Category：Feedback
- Since：0.1.1
- Repository：[UiloOrg/kit-loading-block](https://github.com/UiloOrg/kit-loading-block)

## Install

```bash
pnpm add @uilo/kit-loading-block
```

## Usage

```vue
<script setup lang="ts">
import { ULoadingBlock } from '@uilo/kit-loading-block';
import { ref } from 'vue';

const open = ref(false);
</script>

<template>
  <div class="demo-loading">
    <button type="button" @click="open = !open">Toggle block</button>
    <ULoadingBlock v-model:open="open" text="Processing…" />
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
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop           | Type      | Default | Description                   |
| -------------- | --------- | ------- | ----------------------------- |
| `open?`        | `boolean` | `—`     | Whether the block is visible. |
| `text?`        | `string`  | `—`     | Text.                         |
| `spinnerSize?` | `'sm'     | 'md'    | 'lg'`                         | `'md'` | Spinner size. |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `closed`      | `[]`              | Emitted when leaving finishes.       |
