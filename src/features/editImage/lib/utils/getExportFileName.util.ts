/** File extension used for exported raster images. */
const EXTENSION = '.png'

/**
 * Derives the exported image file name from an uploaded image file name.
 *
 * @param fileName - Original uploaded file name, if available.
 * @returns File name ending with `.png`.
 */
export const getExportFileName = (fileName: null | string): string => {
  if (!fileName) {
    return `image${EXTENSION}`
  }

  const dotIndex = fileName.lastIndexOf('.')

  if (dotIndex <= 0) {
    return `${fileName}${EXTENSION}`
  }

  return `${fileName.slice(0, dotIndex)}${EXTENSION}`
}
