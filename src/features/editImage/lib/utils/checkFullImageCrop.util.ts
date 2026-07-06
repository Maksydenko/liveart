import type { CropCoordinates } from '../../model'

interface CheckFullImageCropImage {
  height: number
  width: number
}

/**
 * Checks whether crop coordinates cover the entire source image.
 *
 * @param coords - Current cropper stencil coordinates.
 * @param image - Loaded image dimensions from the cropper result.
 * @returns True when the selection matches the full image bounds.
 */
export const checkFullImageCrop = (
  coords: CropCoordinates,
  image: CheckFullImageCropImage
): boolean =>
  coords.left === 0 &&
  coords.top === 0 &&
  coords.width === image.width &&
  coords.height === image.height
