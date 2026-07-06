import { nextTick, onMounted, type Ref, ref } from 'vue'

import { useImageStore } from '@/entities/image'

import {
  cropApplyingFadeDurationMs,
  defaultFilterValues,
  type FilterId
} from '../constants'

import { editRecipeVersion } from '../../config'
import {
  bakeCropToDataUrl,
  buildCssFilter,
  checkFullImageCrop,
  composeCropOperations,
  downloadJson,
  getExportFileName,
  getRecipeFileName,
  parseEditRecipe
} from '../../lib'
import type {
  CropCoordinates,
  CropOperation,
  CropOperationWithSrc,
  EditImageCropperExpose,
  EditRecipe
} from '../types'

interface UseEditImageOptions {
  cropperRef: Ref<EditImageCropperExpose | null>
}

const waitForCropFadeOut = (): Promise<void> =>
  new Promise(resolve => {
    setTimeout(resolve, cropApplyingFadeDurationMs)
  })

interface UseEditImageReturn {
  applyCrop: () => Promise<void>
  applyRecipe: (recipe: EditRecipe) => Promise<void>
  cropOperation: Ref<CropCoordinates | null>
  filterValues: Ref<Record<FilterId, number>>
  isCropApplying: Ref<boolean>
  onDownloadRecipe: () => void
  onExport: () => void
  onPreview: () => void
  onRecipeFileChange: (e: Event) => Promise<void>
  onRedo: () => void
  onReset: () => void
  onUndo: () => void
  redoStack: Ref<CropOperationWithSrc[]>
  showPreview: Ref<boolean>
  undoStack: Ref<CropOperationWithSrc[]>
}

/**
 * Manages crop, filter, undo/redo, export, and recipe import for the image editor.
 *
 * @param options - Template ref for the cropper instance.
 * @returns Editor state and action handlers for the edit-image UI.
 *
 * @remarks Crop coordinates in recipes and undo snapshots are stored relative to the original image.
 */
export const useEditImage = ({
  cropperRef
}: UseEditImageOptions): UseEditImageReturn => {
  const isCropApplying = ref(false)

  const undoStack = ref<CropOperationWithSrc[]>([])
  const redoStack = ref<CropOperationWithSrc[]>([])

  const showPreview = ref(false)
  const cropOperation = ref<CropOperation | null>(null)

  const imageStore = useImageStore()

  const filterValues = ref<Record<FilterId, number>>({
    ...defaultFilterValues
  })

  const runWithCropFade = async (
    applyChange: () => Promise<void> | void
  ): Promise<void> => {
    if (isCropApplying.value) {
      return
    }

    isCropApplying.value = true
    await nextTick()
    await waitForCropFadeOut()

    try {
      await applyChange()
      await nextTick()
      await cropperRef.value?.whenSrcSynced()
    } finally {
      isCropApplying.value = false
    }
  }

  const applyCrop = async () => {
    const cropperResult = cropperRef.value?.getResult()

    if (!cropperResult) {
      return
    }

    const {
      canvas: cropperCanvas,
      coordinates: cropperCoords,
      image: cropperImage
    } = cropperResult

    if (checkFullImageCrop(cropperCoords, cropperImage)) {
      return
    }

    await runWithCropFade(() => {
      cropOperation.value = cropOperation.value
        ? composeCropOperations(cropperCoords, cropOperation.value)
        : cropperCoords

      const croppedDataUrl = cropperCanvas?.toDataURL('image/png')

      if (!croppedDataUrl) {
        return
      }

      undoStack.value.push({
        src: croppedDataUrl,
        ...cropOperation.value
      })
      redoStack.value = []
    })
  }

  const applyRecipe = async (recipe: EditRecipe): Promise<void> => {
    const originalSrc = imageStore.originalSrc

    if (!originalSrc) {
      return
    }

    undoStack.value = []
    redoStack.value = []
    cropOperation.value = null
    filterValues.value = recipe.filter ?? {
      ...defaultFilterValues
    }

    if (recipe.crop) {
      const dataUrl = await bakeCropToDataUrl(originalSrc, recipe.crop)

      cropOperation.value = recipe.crop
      undoStack.value.push({
        src: dataUrl,
        ...recipe.crop
      })
    }

    await nextTick()
  }

  const handleUndo = () => {
    const currentSnapshot = undoStack.value.at(-1)

    if (!currentSnapshot) {
      return
    }

    void runWithCropFade(() => {
      undoStack.value.pop()
      redoStack.value.push(currentSnapshot)

      const previousSnapshot = undoStack.value.at(-1)

      if (previousSnapshot) {
        const { src: _src, ...cropCoords } = previousSnapshot
        cropOperation.value = cropCoords
      } else {
        cropOperation.value = null
      }
    })
  }

  const handleRedo = () => {
    const snapshotToRestore = redoStack.value.at(-1)

    if (!snapshotToRestore) {
      return
    }

    void runWithCropFade(() => {
      undoStack.value.push(snapshotToRestore)
      redoStack.value.pop()

      const { src: _src, ...cropCoords } = snapshotToRestore
      cropOperation.value = cropCoords
    })
  }

  const handleRecipeFileChange = async (event: Event) => {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file) {
      return
    }

    input.value = ''

    try {
      const recipe = parseEditRecipe(JSON.parse(await file.text()))
      await applyRecipe(recipe)
    } catch (err) {
      console.error(err)
    }
  }

  const handleDownloadRecipe = () => {
    const recipe: EditRecipe = {
      crop: cropOperation.value ?? undefined,
      filter: filterValues.value,
      version: editRecipeVersion
    }

    const recipeFileName = getRecipeFileName(imageStore.fileName)
    downloadJson(recipe, recipeFileName)
  }

  const handlePreview = () => {
    showPreview.value = !showPreview.value
  }

  const handleReset = () => {
    filterValues.value = {
      ...defaultFilterValues
    }
    undoStack.value = []
    redoStack.value = []
    cropOperation.value = null
  }

  const handleExport = () => {
    const cropperResult = cropperRef.value?.getResult()
    const sourceCanvas = cropperResult?.canvas

    if (!sourceCanvas) {
      return
    }

    const exportCanvas = document.createElement('canvas')
    exportCanvas.width = sourceCanvas.width
    exportCanvas.height = sourceCanvas.height

    const ctx = exportCanvas.getContext('2d')

    if (!ctx) {
      return
    }

    ctx.filter = buildCssFilter(filterValues.value)
    ctx.drawImage(sourceCanvas, 0, 0)

    const link = document.createElement('a')
    link.href = exportCanvas.toDataURL('image/png')
    link.download = getExportFileName(imageStore.fileName)
    link.click()
  }

  onMounted(() => {
    window.addEventListener('keydown', e => {
      if (e.ctrlKey && !e.shiftKey && e.code === 'KeyZ') {
        handleUndo()
      }

      if (e.ctrlKey && e.shiftKey && e.code === 'KeyZ') {
        handleRedo()
      }
    })
  })

  return {
    applyCrop,
    applyRecipe,
    cropOperation,
    filterValues,
    isCropApplying,
    onDownloadRecipe: handleDownloadRecipe,
    onExport: handleExport,
    onPreview: handlePreview,
    onRecipeFileChange: handleRecipeFileChange,
    onRedo: handleRedo,
    onReset: handleReset,
    onUndo: handleUndo,
    redoStack,
    showPreview,
    undoStack
  }
}
