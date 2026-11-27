# ULoadingBlock Loading block

English | [简体中文](https://github.com/UiloOrg/kit-loading-block/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions.

- Category：Feedback
- Since：0.1.1
- Repository：[UiloOrg/kit-loading-block](https://github.com/UiloOrg/kit-loading-block)
- Documentation：[uilo.dev/components/loading-block](https://uilo.dev/components/loading-block)

## Install

```bash
pnpm add @uilo/kit-loading-block
```

## Usage

```ts
import { ULoadingBlock } from '@uilo/kit-loading-block';
```

## Examples

```vue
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
```

## API

### Props

| Prop           | Type                   | Default | Description                   |
| -------------- | ---------------------- | ------- | ----------------------------- |
| `open?`        | `boolean`              | `—`     | Whether the block is visible. |
| `text?`        | `string`               | `—`     | Text.                         |
| `spinnerSize?` | `'sm' \| 'md' \| 'lg'` | `'md'`  | Spinner size.                 |

### Events

| Event         | Payload           | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `update:open` | `[open: boolean]` | Emitted when the open state changes. |
| `closed`      | `[]`              | Emitted when leaving finishes.       |
