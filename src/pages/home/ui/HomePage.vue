<script lang="ts" setup>
import { EditImage } from '@/features/editImage'
import { UploadImage } from '@/features/uploadImage'

import { useImageStore } from '@/entities/image'

const imageStore = useImageStore()
</script>

<template>
  <UploadImage v-if="!imageStore.hasImage" />
  <EditImage v-else :key="imageStore.originalSrc ?? undefined" />
</template>
