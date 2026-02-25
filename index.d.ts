import type MarkdownIt from "markdown-it";

export interface TaskListsOptions {
  /**
   * Whether checkboxes are enabled (not disabled).
   * @default false
   */
  enabled?: boolean;

  /**
   * Wrap the checkbox and text in a <label> element.
   * @default false
   */
  label?: boolean;

  /**
   * Add the label after the checkbox with a `for` attribute.
   * Only applies when `label` is true.
   * @default false
   */
  labelAfter?: boolean;
}

declare function markdownItTaskLists(
  md: MarkdownIt,
  options?: TaskListsOptions
): void;

export default markdownItTaskLists;
