import { filters } from '../../model/constants/filters.const'

import { editRecipeVersion } from '../../config'
import type {
  CropOperation,
  EditRecipe,
  FilterOperation
} from '../../model/types'

/**
 * Checks whether a value is a non-null object suitable for key lookup.
 *
 * @param value - Parsed JSON value.
 */
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/**
 * Checks whether a value matches crop coordinates shape.
 *
 * @param value - Candidate crop payload from parsed JSON.
 */
const isCropOperation = (value: unknown): value is CropOperation =>
  isRecord(value) &&
  typeof value.left === 'number' &&
  typeof value.top === 'number' &&
  typeof value.width === 'number' &&
  typeof value.height === 'number'

/**
 * Checks whether a value contains numeric entries for every supported filter id.
 *
 * @param value - Candidate filter payload from parsed JSON.
 */
const isFilterOperation = (value: unknown): value is FilterOperation =>
  isRecord(value) &&
  filters.every(filter => typeof value[filter.id] === 'number')

/**
 * Validates and normalizes unknown JSON into an edit recipe.
 *
 * @param value - Parsed JSON payload from an uploaded recipe file.
 * @returns Normalized recipe with the current supported version.
 *
 * @remarks Throws when the payload shape or version is invalid.
 */
export const parseEditRecipe = (value: unknown): EditRecipe => {
  if (!isRecord(value)) {
    throw new Error('Recipe must be a JSON object')
  }

  if (value.version !== editRecipeVersion) {
    throw new Error('Unsupported recipe version')
  }

  if (value.filter !== undefined && !isFilterOperation(value.filter)) {
    throw new Error('Invalid filter in recipe')
  }

  if (value.crop !== undefined && !isCropOperation(value.crop)) {
    throw new Error('Invalid crop in recipe')
  }

  return {
    crop: value.crop,
    filter: value.filter,
    version: editRecipeVersion
  }
}
