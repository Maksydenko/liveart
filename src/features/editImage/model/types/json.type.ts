import type { FilterId } from '../constants'
import type { CropCoordinates } from './cropCoordinates.type'

/**
 * Crop rectangle stored in an edit recipe, relative to the original image.
 */
export type CropOperation = CropCoordinates

/**
 * Baked crop snapshot kept on the undo and redo stacks.
 */
export interface CropOperationWithSrc extends CropOperation {
  src: string
}

/**
 * Serializable edit state exported to and imported from JSON.
 */
export interface EditRecipe {
  crop?: CropOperation
  filter?: FilterOperation
  version: number
}

/**
 * Filter slider and checkbox values keyed by filter id.
 */
export type FilterOperation = Record<FilterId, number>
