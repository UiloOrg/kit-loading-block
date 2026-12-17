import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

import ULoadingBlock from '../src/ULoadingBlock.vue';
import { showLoadingBlock } from '../src/loading';

let wrapper: VueWrapper | null = null;

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  document.body.style.overflow = '';
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe('ULoadingBlock', () => {
  it('渲染加载块且不锁滚动', () => {
    wrapper = mount(ULoadingBlock, {
      props: { open: true, text: '处理中' },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-block')?.textContent).toContain('处理中');
    expect(document.querySelector('.u-loading-block .u-spinner')).not.toBeNull();
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('spinnerSize 映射到 USpinner 像素尺寸', () => {
    wrapper = mount(ULoadingBlock, {
      props: { open: true, spinnerSize: 'lg' },
      attachTo: document.body,
    });
    const spinner = document.querySelector('.u-spinner') as HTMLElement;
    expect(spinner.style.width).toBe('calc(30 * var(--uilo-unit))');
    expect(spinner.style.height).toBe('calc(30 * var(--uilo-unit))');
  });

  it('支持延迟显示与最短展示时长', async () => {
    vi.useFakeTimers();
    wrapper = mount(ULoadingBlock, {
      props: { open: true, delay: 100, minDuration: 200 },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-block')).toBeNull();
    vi.advanceTimersByTime(100);
    await Promise.resolve();
    expect(document.querySelector('.u-loading-block')).not.toBeNull();
    await wrapper.setProps({ open: false });
    expect(document.querySelector('.u-loading-block')).not.toBeNull();
    vi.advanceTimersByTime(200);
    await Promise.resolve();
    expect(document.querySelector('.u-loading-block')).toBeNull();
  });

  it('支持 inline、背景色与无文案可访问名称', () => {
    wrapper = mount(ULoadingBlock, {
      props: { open: true, inline: true, background: 'rgba(1, 2, 3, 0.5)', label: '正在处理' },
      attachTo: document.body,
    });
    const block = document.querySelector('.u-loading-block') as HTMLElement;
    expect(block.classList.contains('is-inline')).toBe(true);
    expect(block.style.background).toBe('rgba(1, 2, 3, 0.5)');
    expect(block.getAttribute('aria-label')).toBe('正在处理');
  });

  it('自定义 spinner 插槽替代默认指示', () => {
    wrapper = mount(ULoadingBlock, {
      props: { open: true },
      slots: { spinner: () => h('span', { class: 'custom-spinner' }, '…') },
      attachTo: document.body,
    });
    expect(document.querySelector('.custom-spinner')).not.toBeNull();
    expect(document.querySelector('.u-spinner')).toBeNull();
    expect(document.querySelector('.u-loading-block__spinner')?.classList).toContain(
      'has-custom-spinner',
    );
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
