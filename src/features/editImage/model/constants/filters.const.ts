import type { Option } from '@/shared/model'

import { FilterValue } from '../enums'

/**
 * Filter definitions shown in the editor sidebar.
 */
export const filters = [
  {
    id: 'brightness',
    label: 'Brightness',
    value: FilterValue.ExtendedSlider
  },
  {
    id: 'contrast',
    label: 'Contrast',
    value: FilterValue.ExtendedSlider
  },
  {
    id: 'saturate',
    label: 'Saturate',
    value: FilterValue.ExtendedSlider
  },
  {
    id: 'grayscale',
    label: 'Grayscale',
    value: FilterValue.Slider
  },
  {
    id: 'sepia',
    label: 'Sepia',
    value: FilterValue.Slider
  },
  {
    id: 'invert',
    label: 'Invert',
    value: FilterValue.Checkbox
  }
] as const satisfies Option[]

/**
 * Neutral filter percentages used on reset and when a recipe omits filters.
 */
export const defaultFilterValues = {
  brightness: 100,
  contrast: 100,
  grayscale: 0,
  invert: 0,
  saturate: 100,
  sepia: 0
} as const satisfies Record<FilterId, number>

export type FilterId = (typeof filters)[number]['id']
