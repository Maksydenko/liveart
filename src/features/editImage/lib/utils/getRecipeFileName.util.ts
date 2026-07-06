/** File extension appended to the uploaded image base name for recipe exports. */
const EXTENSION = '.operations.json'

/**
 * Derives the edit-recipe JSON file name from an uploaded image file name.
 *
 * @param fileName - Original uploaded file name, if available.
 * @returns File name ending with `.operations.json`.
 */
export const getRecipeFileName = (fileName: null | string): string => {
  if (!fileName) {
    return `image${EXTENSION}`
  }

  const dotIndex = fileName.lastIndexOf('.')

  if (dotIndex <= 0) {
    return `${fileName}${EXTENSION}`
  }

  return `${fileName.slice(0, dotIndex)}${EXTENSION}`
}
