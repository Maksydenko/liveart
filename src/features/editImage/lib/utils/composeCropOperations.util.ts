import type { CropOperation } from '../../model'

/**
 * Composes a new crop with a previous crop in original-image coordinates.
 *
 * @param newCropOperation - Crop applied on the current baked image.
 * @param oldCropOperation - Crop already stored relative to the original image.
 * @returns Combined crop rectangle relative to the original image.
 *
 * @remarks Offsets add; width and height come from the inner crop only.
 */
export const composeCropOperations = (
  newCropOperation: CropOperation,
  oldCropOperation: CropOperation
): CropOperation => ({
  ...newCropOperation,
  height: newCropOperation.height,
  left: newCropOperation.left + oldCropOperation.left,
  top: newCropOperation.top + oldCropOperation.top,
  width: newCropOperation.width
})
