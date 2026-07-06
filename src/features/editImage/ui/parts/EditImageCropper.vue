<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import Cropper from 'cropperjs'

import { useImageStore } from '@/entities/image'

import type { EditImageCropperResult } from '../../model'

import 'cropperjs/dist/cropper.css'

interface EditImageCropperProps {
  filter?: string
  showPreview?: boolean
  src: string
}

const { showPreview = false, src } = defineProps<EditImageCropperProps>()

const imageStore = useImageStore()

const rootRef = ref<HTMLDivElement | null>(null)
const imageRef = ref<HTMLImageElement | null>(null)

interface CropperInstance extends Cropper {
  resize: () => void
}

let cropper: CropperInstance | null = null
let resizeObserver: null | ResizeObserver = null
let savedCropBoxData: Cropper.CropBoxData | null = null
let srcSyncPromise: Promise<void> = Promise.resolve()

const destroyCropper = () => {
  cropper?.destroy()
  cropper = null
  savedCropBoxData = null
}

const resizeCropper = () => {
  cropper?.resize()
}

const expandCropBoxToCanvas = () => {
  if (!cropper) {
    return
  }

  const canvasData = cropper.getCanvasData()

  cropper.setCropBoxData({
    height: canvasData.height,
    left: canvasData.left,
    top: canvasData.top,
    width: canvasData.width
  })
}

const waitForCropperReplace = (
  imageElement: HTMLImageElement,
  cropperInstance: CropperInstance
): Promise<void> =>
  new Promise(resolve => {
    imageElement.addEventListener('ready', () => resolve(), { once: true })
    cropperInstance.replace(src)
  })

const runSyncCropperAfterSrcChange = async (): Promise<void> => {
  const cropperInstance = cropper
  const imageElement = imageRef.value

  if (!cropperInstance || !imageElement) {
    return
  }

  await waitForCropperReplace(imageElement, cropperInstance)
  await nextTick()
  resizeCropper()

  if (showPreview) {
    expandCropBoxToCanvas()

    return
  }

  if (!savedCropBoxData) {
    return
  }

  cropperInstance.setCropBoxData(savedCropBoxData)
  savedCropBoxData = null
}

const syncCropperAfterSrcChange = () => {
  srcSyncPromise = runSyncCropperAfterSrcChange()
}

const initCropper = () => {
  const imageElement = imageRef.value

  if (!imageElement) {
    return
  }

  destroyCropper()

  const instance = new Cropper(imageElement, {
    autoCropArea: 1,
    background: false,
    ready() {
      instance.resize()
    },
    responsive: true,
    viewMode: 2
  }) as CropperInstance

  cropper = instance
}

const getResult = (): EditImageCropperResult | null => {
  if (!cropper) {
    return null
  }

  const data = cropper.getData(true)
  const imageData = cropper.getImageData()
  const canvas = cropper.getCroppedCanvas()

  return {
    canvas,
    coordinates: {
      height: data.height,
      left: data.x,
      top: data.y,
      width: data.width
    },
    image: {
      height: imageData.naturalHeight,
      width: imageData.naturalWidth
    }
  }
}

watch(
  () => showPreview,
  isPreview => {
    if (!cropper || !isPreview) {
      return
    }

    savedCropBoxData = cropper.getCropBoxData()
  }
)

watch(() => src, syncCropperAfterSrcChange)

onMounted(() => {
  initCropper()

  const rootElement = rootRef.value

  if (!rootElement) {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    resizeCropper()
  })
  resizeObserver.observe(rootElement)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  destroyCropper()
})

defineExpose({
  getResult,
  whenSrcSynced: () => srcSyncPromise
})
</script>

<template>
  <div
    ref="rootRef"
    class="edit-image-cropper"
    :class="{
      'edit-image-cropper_preview': showPreview
    }"
    :style="{
      '--edit-image-cropper-filter': filter
    }"
  >
    <img
      ref="imageRef"
      :alt="imageStore.fileName ?? ''"
      class="edit-image-cropper__image"
      :src="src"
    />
  </div>
</template>

<style lang="scss" scoped>
@use 'sass:color' as sassColor;
@use '@/app/styles/module' as *;

.edit-image-cropper {
  :deep(.cropper-container) {
    img {
      filter: var(--edit-image-cropper-filter, none);
    }
  }

  :deep(.cropper-view-box) {
    outline: none;
  }

  :deep(.cropper-face) {
    background: transparent;
  }

  :deep(.cropper-modal) {
    background: sassColor.change($main-bg-color, $alpha: 0.5);
    opacity: 1;
  }

  // .edit-image-cropper_preview
  &_preview {
    :deep(.cropper-modal) {
      opacity: 0;
    }

    :deep(.cropper-line),
    :deep(.cropper-point),
    :deep(.cropper-dashed),
    :deep(.cropper-center) {
      display: none;
    }
  }
}
</style>
