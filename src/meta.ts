/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'ULoadingBlock',
  category: 'feedback',
  since: '0.1.1',
  i18n: {
    'zh-CN': {
      title: '加载块',
      description: '居中加载块：不锁滚动、不自动消失，可配合异步动作使用。',
    },
    'en-US': {
      title: 'Loading block',
      description:
        'Centered loading block that does not lock scrolling or auto-dismiss, pairing well with async actions.',
    },
  },
} as const;
