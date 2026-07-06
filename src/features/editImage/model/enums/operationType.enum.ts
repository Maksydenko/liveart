import type { ValueOf } from '@/shared/model'

/**
 * Supported operation kinds in the edit-recipe model.
 */
export const OperationType = {
  Crop: 'crop',
  Filter: 'filter'
} as const
export type OperationType = ValueOf<typeof OperationType>
