/**
 * Triggers a browser download of a JSON file.
 *
 * @param data - Serializable payload written to the file body.
 * @param fileName - Target download file name.
 */
export const downloadJson = (data: unknown, fileName: string): void => {
  const link = document.createElement('a')
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  })

  link.href = URL.createObjectURL(blob)
  link.download = fileName
  link.click()
  URL.revokeObjectURL(link.href)
}
