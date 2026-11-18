import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import ULoadingBlock from '../src/ULoadingBlock.vue';
import { showLoadingBlock } from '../src/loading';

let wrapper: VueWrapper | null = null;

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  document.body.style.overflow = '';
  document.body.innerHTML = '';
});

describe('ULoadingBlock', () => {
  it('渲染加载块且不锁滚动', () => {
    wrapper = mount(ULoadingBlock, {
      props: { open: true, text: '处理中' },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-block')?.textContent).toContain('处理中');
    expect(document.body.style.overflow).not.toBe('hidden');
  });
});

describe('命令式加载块', () => {
  it('打开并销毁后卸载', async () => {
    const handle = showLoadingBlock({ text: '命令式块' });
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-block__text')?.textContent).toBe('命令式块');
    });
    handle.destroy();
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-block')).toBeNull();
    });
  });
});
