import type { CropCoordinates } from './cropCoordinates.type'

/**
 * Public API exposed by the cropper UI wrapper.
 */
export interface EditImageCropperExpose {
  getResult: () => EditImageCropperResult | null
  whenSrcSynced: () => Promise<void>
}

/**
 * Cropper snapshot returned to the edit-image composable.
 */
export interface EditImageCropperResult {
  canvas: HTMLCanvasElement | null
  coordinates: CropCoordinates
  image: {
    height: number
    width: number
  }
}
