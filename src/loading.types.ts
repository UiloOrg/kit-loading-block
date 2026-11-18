/** 居中加载块属性。
 * @en Loading block props. */
export interface Props {
  /** 是否显示。
   * @en Whether the block is visible. */
  open?: boolean;
  /** 文案。
   * @en Text. */
  text?: string;
  /**
   * 指示尺寸。
   * @default 'md'
   * @en Spinner size.
   */
  spinnerSize?: 'sm' | 'md' | 'lg';
}

/** 加载块事件。
 * @en Loading block events. */
export interface Emits {
  /** 打开状态变化。
   * @en Emitted when the open state changes. */
  'update:open': [open: boolean];
  /** 离场完成。
   * @en Emitted when leaving finishes. */
  closed: [];
}
