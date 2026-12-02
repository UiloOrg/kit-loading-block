import type {
  Props as ULoadingBlockProps,
  Emits as ULoadingBlockEmits,
  Slots as ULoadingBlockSlots,
} from './ULoadingBlock.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    ULoadingBlock?: UiloComponentDefault<
      ULoadingBlockProps,
      ULoadingBlockEmits,
      ULoadingBlockSlots
    >;
  }
}
