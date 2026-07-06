/**
 * Label/value pair for options in selects, navigation, carousels, and similar UI.
 *
 * @typeParam T - Payload stored in `value` (React node, primitive, etc.).
 * @typeParam K - Label type; usually `string` or another React `Key`-compatible value.
 */
export interface Option<T = string, K = string> {
  id: string
  label: K
  value: T
}
