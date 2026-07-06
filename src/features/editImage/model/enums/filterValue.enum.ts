import type { ValueOf } from '@/shared/model'

/**
 * UI control kinds used to edit individual filters.
 */
export const FilterValue = {
  Checkbox: 'checkbox',
  ExtendedSlider: 'extendedSlider',
  Slider: 'slider'
} as const
export type FilterValue = ValueOf<typeof FilterValue>
