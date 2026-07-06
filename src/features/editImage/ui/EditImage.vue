<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'

import { VBtn } from 'vuetify/components'

import { useImageStore } from '@/entities/image'

import { buildCssFilter } from '../lib'
import {
  cropApplyingFadeDurationMs,
  type EditImageCropperExpose,
  useEditImage
} from '../model'
import { EditImageCropper, EditImageSidebar } from './parts'

const cropperRef = useTemplateRef<EditImageCropperExpose>('cropperRef')

const imageStore = useImageStore()

const {
  applyCrop,
  filterValues,
  isCropApplying,
  onDownloadRecipe,
  onExport,
  onPreview,
  onRecipeFileChange,
  onRedo,
  onReset,
  onUndo,
  redoStack,
  showPreview,
  undoStack
} = useEditImage({
  cropperRef
})

const imageSrc = computed(
  () => undoStack.value.at(-1)?.src ?? imageStore.originalSrc ?? ''
)

const handleClose = () => {
  imageStore.clear()
}
</script>

<template>
  <div
    class="edit-image"
    :class="{
      'edit-image_preview': showPreview
    }"
  >
    <EditImageCropper
      ref="cropperRef"
      class="edit-image__cropper"
      :class="{
        'edit-image__cropper_applying': isCropApplying
      }"
      :filter="showPreview ? 'none' : buildCssFilter(filterValues)"
      :showPreview="showPreview"
      :src="showPreview ? (imageStore.originalSrc ?? '') : imageSrc"
      :style="{
        '--edit-image-cropper-fade-duration': `${cropApplyingFadeDurationMs}ms`
      }"
    />

    <div class="edit-image__cropper-controls">
      <VBtn
        :disabled="!undoStack.length || isCropApplying || showPreview"
        icon="mdi-undo"
        @click="onUndo"
      />
      <VBtn
        :disabled="isCropApplying || showPreview"
        icon="mdi-crop"
        @click="applyCrop"
      />
      <VBtn
        :disabled="!redoStack.length || isCropApplying || showPreview"
        icon="mdi-redo"
        @click="onRedo"
      />
    </div>

    <EditImageSidebar
      v-model:filter-values="filterValues"
      :show-preview="showPreview"
      @download-recipe="onDownloadRecipe"
      @export-image="onExport"
      @preview="onPreview"
      @recipe-file-change="onRecipeFileChange"
      @reset="onReset"
    />

    <VBtn class="edit-image__close" icon="mdi-close" @click="handleClose" />
  </div>
</template>

<style lang="scss" scoped>
@use '@/app/styles/module' as *;

.edit-image {
  position: relative;
  display: grid;
  flex: 1;
  grid-template-rows: minmax(0, 1fr);
  min-height: 0;
  padding: rem(24);

  // .edit-image__cropper
  &__cropper {
    min-width: 0;
    min-height: 0;
    opacity: 1;
    transition: opacity var(--edit-image-cropper-fade-duration, 200ms)
      ease-in-out;

    // .edit-image__cropper_applying
    &_applying {
      pointer-events: none;
      opacity: 0;
    }
  }

  // .edit-image__cropper-controls
  &__cropper-controls {
    position: absolute;
    bottom: rem(48);
    left: 50%;
    display: flex;
    gap: rem(8);
    translate: -50% 0;
  }

  // .edit-image__close
  &__close {
    position: absolute;
    top: rem(24);
    right: rem(24);
    min-width: auto;
    aspect-ratio: 1;
  }

  :deep(.v-btn) {
    color: $white;
    background: $black50;

    &.v-btn--disabled {
      opacity: 0.5;
    }
  }

  // .edit-image_preview
  &_preview {
    // .edit-image__cropper
    .edit-image__cropper {
      pointer-events: none;
    }

    :deep(.edit-image__list) {
      pointer-events: none;
      opacity: 0.5;
    }
  }
}
</style>
