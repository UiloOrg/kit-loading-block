# ULoadingBlock 加载块

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

居中加载块：不锁滚动、不自动消失，可配合异步动作使用。

- 分类：反馈
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-loading-block](https://github.com/UiloOrg/kit-loading-block)

## 安装

```bash
pnpm add @uilo/kit-loading-block
```

## 使用

```vue
<script setup lang="ts">
import { ULoadingBlock } from '@uilo/kit-loading-block';
import { ref } from 'vue';

const open = ref(false);
</script>

<template>
  <div class="demo-loading">
    <button type="button" @click="open = !open">切换加载块</button>
    <ULoadingBlock v-model:open="open" text="处理中…" />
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

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性           | 类型      | 默认值 | 说明       |
| -------------- | --------- | ------ | ---------- |
| `open?`        | `boolean` | `—`    | 是否显示。 |
| `text?`        | `string`  | `—`    | 文案。     |
| `spinnerSize?` | `'sm'     | 'md'   | 'lg'`      | `'md'` | 指示尺寸。 |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 打开状态变化。 |
| `closed`      | `[]`              | 离场完成。     |
