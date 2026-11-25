import { createImperative, type ImperativeHandle } from '@uilo/kit-overlay';

import ULoadingBlock from './ULoadingBlock.vue';

import type { Props } from './ULoadingBlock.vue';

/** 命令式打开居中加载块；返回句柄，单例由调用方持有。 */
export const showLoadingBlock = (props: Props = {}): ImperativeHandle<Props> => {
  const controller = createImperative<Props>({
    component: ULoadingBlock,
    dischargeEvent: 'closed',
  });
  controller.show({ props: { ...props, open: true } });
  return {
    get root() {
      return controller.root;
    },
    update: controller.update,
    close: controller.close,
    destroy: controller.destroy,
  };
};
