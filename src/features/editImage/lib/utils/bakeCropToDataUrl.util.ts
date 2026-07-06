import type { CropCoordinates } from '../../model'

/**
 * Crops a source image and returns the result as a PNG data URL.
 *
 * @param src - Image URL or data URL to crop from.
 * @param crop - Crop rectangle relative to the source image.
 * @returns Promise that resolves with a PNG data URL.
 *
 * @remarks Used when replaying a saved recipe on the original image, without the cropper UI.
 */
export const bakeCropToDataUrl = (
  src: string,
  crop: CropCoordinates
): Promise<string> =>
  new Promise((resolve, reject) => {
    const image = new Image()

    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = crop.width
      canvas.height = crop.height

      const ctx = canvas.getContext('2d')

      if (!ctx) {
        reject(new Error('Canvas context unavailable'))

        return
      }

      ctx.drawImage(
        image,
        crop.left,
        crop.top,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
      )

      resolve(canvas.toDataURL('image/png'))
    }

    image.onerror = () => {
      reject(new Error('Failed to load image for crop'))
    }

    image.src = src
  })
