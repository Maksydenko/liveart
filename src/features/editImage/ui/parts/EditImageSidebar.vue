<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

import {
  VBtn,
  VCheckbox,
  VExpansionPanel,
  VExpansionPanels,
  VExpansionPanelText,
  VSlider
} from 'vuetify/components'

import { type FilterId, filters, FilterValue } from '../../model'

interface EditImageSidebarEmits {
  downloadRecipe: []
  exportImage: []
  preview: []
  recipeFileChange: [event: Event]
  reset: []
}

interface EditImageSidebarProps {
  showPreview: boolean
}

const filterValues = defineModel<Record<FilterId, number>>('filterValues', {
  required: true
})

const { showPreview } = defineProps<EditImageSidebarProps>()

const emit = defineEmits<EditImageSidebarEmits>()

const recipeInputRef = useTemplateRef<HTMLInputElement>('recipeInputRef')

const openPanel = ref('filters')

const handleUploadRecipe = () => {
  recipeInputRef.value?.click()
}

const handleCheckboxUpdate = (value: boolean | null) => {
  filterValues.value.invert = value ? 100 : 0
}
</script>

<template>
  <div class="edit-image__sidebar">
    <VExpansionPanels v-model="openPanel" class="edit-image__expansion-panels">
      <VExpansionPanel class="edit-image__panel" value="filters">
        <template #title />

        <VExpansionPanelText>
          <div class="edit-image__filters">
            <ul class="edit-image__list">
              <li
                v-for="filter in filters"
                :key="filter.id"
                class="edit-image__item"
                :class="{
                  'edit-image__item_checkbox':
                    filter.value === FilterValue.Checkbox
                }"
              >
                <label class="edit-image__label" :for="`${filter.id}-filter`">
                  {{ filter.label }}
                  <span v-if="filter.value !== FilterValue.Checkbox"
                    >{{ filterValues[filter.id] }}%
                  </span>
                </label>
                <VSlider
                  v-if="filter.value !== FilterValue.Checkbox"
                  :id="`${filter.id}-filter`"
                  v-model="filterValues[filter.id]"
                  :max="filter.value === FilterValue.ExtendedSlider ? 200 : 100"
                  min="0"
                  step="1"
                />
                <VCheckbox
                  v-if="filter.value === FilterValue.Checkbox"
                  :id="`${filter.id}-filter`"
                  class="edit-image__checkbox"
                  :model-value="filterValues[filter.id] === 100"
                  @update:model-value="handleCheckboxUpdate"
                />
              </li>
            </ul>
          </div>
        </VExpansionPanelText>
      </VExpansionPanel>
    </VExpansionPanels>

    <div class="edit-image__actions">
      <input
        ref="recipeInputRef"
        accept="application/json,.json"
        hidden
        type="file"
        @change="emit('recipeFileChange', $event)"
      />

      <VBtn
        :disabled="showPreview"
        icon="mdi-upload"
        @click="handleUploadRecipe"
      />
      <VBtn
        :disabled="showPreview"
        icon="mdi-download"
        @click="emit('downloadRecipe')"
      />
      <VBtn icon="mdi-compare" @click="emit('preview')" />
      <VBtn :disabled="showPreview" icon="mdi-restart" @click="emit('reset')" />
      <VBtn
        :disabled="showPreview"
        icon="mdi-export"
        @click="emit('exportImage')"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/app/styles/module' as *;

.edit-image {
  // .edit-image__sidebar
  &__sidebar {
    position: absolute;
    right: rem(24);
    bottom: rem(24);
    display: flex;
    flex-direction: column;
    gap: rem(8);
    align-items: flex-end;
    pointer-events: none;
  }

  // .edit-image__expansion-panels
  &__expansion-panels {
    pointer-events: auto;

    :deep(.v-expansion-panel-title) {
      justify-content: center;
      min-height: rem(48);
      color: $white;
    }

    :deep(.v-expansion-panel-title__icon) {
      margin-inline-start: 0;
    }
  }

  // .edit-image__panel
  &__panel {
    width: rem(300);
    background: $black50;
    border-radius: rem(8);
  }

  // .edit-image__filters
  &__filters {
    :deep(.v-slider-track__background) {
      background: $white50;
    }

    :deep(.v-slider-track__fill) {
      background: $white;
    }

    :deep(.v-slider-thumb) {
      color: $white;
    }
  }

  // .edit-image__list
  &__list {
    display: flex;
    flex-direction: column;
    gap: rem(8);
  }

  // .edit-image__item
  &__item {
    // .edit-image__item_checkbox
    &_checkbox {
      display: flex;
      gap: rem(8);
      align-items: center;
      justify-content: space-between;
    }

    :deep(.v-input__details) {
      display: none;
    }
  }

  // .edit-image__label
  &__label {
    flex: 1;
    color: $white;
  }

  // .edit-image__checkbox
  &__checkbox {
    :deep(.v-selection-control) {
      min-height: auto;
    }

    :deep(.v-selection-control__input > .v-icon) {
      color: $white;
    }
  }

  // .edit-image__actions
  &__actions {
    display: inline-flex;
    gap: rem(8);
    pointer-events: auto;
  }

  :deep(.v-btn) {
    color: $white;
    background: $black50;

    &.v-btn--disabled {
      opacity: 0.5;
    }
  }
}
</style>
