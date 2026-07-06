<script setup lang="ts">
import { VFileUpload } from 'vuetify/labs/components'

import { useImageStore } from '@/entities/image'

const imageStore = useImageStore()

const onSelect = (file: File | File[] | undefined) => {
  const selected = Array.isArray(file) ? file[0] : file

  if (!selected) {
    return
  }

  void imageStore.setImage(selected)
}
</script>

<template>
  <div class="upload-image">
    <VFileUpload
      class="upload-image__file-upload"
      density="comfortable"
      filter-by-type="image/*"
      @update:model-value="onSelect"
    />
  </div>
</template>

<style lang="scss" scoped>
@use '@/app/styles/module' as *;

.upload-image {
  display: grid;
  flex: 1;
  place-items: center;
  padding: rem(24);

  // .upload-image__file-upload
  &__file-upload {
    width: 100%;
    max-width: rem(960);
  }

  :deep(.v-file-upload-dropzone) {
    gap: rem(16);
    padding: rem(24);
    color: $white;
    background: transparent;
    border: rem(2) dashed $border-color;
  }

  :deep(.v-file-upload-list) {
    display: none;
  }
}
</style>
