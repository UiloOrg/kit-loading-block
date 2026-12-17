<script setup lang="ts">
import { ref } from 'vue';

import { ULoadingBlock } from '@uilo/kit-loading-block';

const delayedOpen = ref(false);
const backgroundOpen = ref(false);
const closedCount = ref(0);

const onClosed = (): void => {
  closedCount.value += 1;
};
</script>

<template>
  <div id="loading-coverage">
    <section>
      <button id="loading-delayed-open" type="button" @click="delayedOpen = true">延迟打开</button>
      <button id="loading-delayed-close" type="button" @click="delayedOpen = false">
        延迟关闭
      </button>
      <span id="loading-closed-count">{{ closedCount }}</span>
      <ULoadingBlock
        v-model:open="delayedOpen"
        text="延迟覆盖块"
        :delay="200"
        :min-duration="400"
        @closed="onClosed"
      />
    </section>
    <section>
      <button id="loading-bg-toggle" type="button" @click="backgroundOpen = !backgroundOpen">
        背景切换
      </button>
      <ULoadingBlock
        v-model:open="backgroundOpen"
        text="背景覆盖块"
        background="rgb(10 20 30 / 80%)"
      />
    </section>
  </div>
</template>
