import { computed, ref } from 'vue'

import { defineStore } from 'pinia'

/**
 * Central store for the working image.
 *
 * @remarks
 * Keeps the original as an immutable data URL so every edit stays
 * non-destructive; the preview is derived from it, never written back.
 */
export const useImageStore = defineStore('image', () => {
  const originalSrc = ref<null | string>(null)
  const fileName = ref<null | string>(null)

  const hasImage = computed(() => originalSrc.value !== null)

  const setImage = (file: File) =>
    new Promise<void>((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = () => {
        originalSrc.value = reader.result as string
        fileName.value = file.name
        resolve()
      }
      reader.onerror = () =>
        reject(reader.error ?? new Error('Failed to read file'))
      reader.readAsDataURL(file)
    })

  const clear = () => {
    originalSrc.value = null
    fileName.value = null
  }

  return {
    clear,
    fileName,
    hasImage,
    originalSrc,
    setImage
  }
})
