# ULoadingBlock 加载块

[English](https://github.com/UiloOrg/kit-loading-block/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

页面居中加载块：固定居中、不锁滚动、不自动消失，可配合异步动作使用。

- 分类：反馈
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-loading-block](https://github.com/UiloOrg/kit-loading-block)
- 文档：[uilo.dev/zh-CN/components/loading-block](https://uilo.dev/zh-CN/components/loading-block)

## 安装

```bash
pnpm add @uilo/kit-loading-block
```

## 使用

```ts
import { ULoadingBlock } from '@uilo/kit-loading-block';
```

## 示例

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const open = ref(false);
</script>

<template>
  <div class="demo-loading">
    <section class="demo-item">
      <h3 class="demo-item__title">基础加载块</h3>
      <button type="button" @click="open = !open">切换加载块</button>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">lg 尺寸</h3>
      <ULoadingBlock v-model:open="open" spinner-size="lg" text="处理中…" />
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

### 属性

| 属性           | 类型                   | 默认值 | 说明       |
| -------------- | ---------------------- | ------ | ---------- |
| `open?`        | `boolean`              | `—`    | 是否显示。 |
| `text?`        | `string`               | `—`    | 文案。     |
| `spinnerSize?` | `'sm' \| 'md' \| 'lg'` | `'md'` | 指示尺寸。 |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |
