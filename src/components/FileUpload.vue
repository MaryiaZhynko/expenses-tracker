<template>
  <div>
    <input
      :id="id"
      ref="fileInput"
      type="file"
      :accept="accept"
      :disabled="disabled"
      :multiple="multiple"
      class="hidden"
      @change="handleFileChange"
    >
    <Button
      :disabled="disabled"
      :variant="variant"
      @click="triggerFileInput"
    >
      <slot>{{ label }}</slot>
    </Button>
    <div 
      v-if="selectedFileName" 
      class="text-sm mt-2"
      :style="{ color: 'var(--color-text-secondary)' }"
    >
      {{ $t('fileUpload.selected') }}: {{ selectedFileName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import Button from "./Button.vue";

interface Props {
  id?: string;
  accept?: string;
  disabled?: boolean;
  multiple?: boolean;
  variant?: "primary" | "secondary" | "success" | "danger" | "outline";
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  multiple: false,
  variant: "primary",
  label: "Upload File",
});

const { t } = useI18n();

const fileInput = ref<HTMLInputElement | null>(null);
const selectedFileName = ref<string>("");

const emit = defineEmits<{
  change: [files: FileList | null];
}>();

const triggerFileInput = () => {
  if (!props.disabled && fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const files = target.files;
  
  if (files && files.length > 0) {
    if (props.multiple) {
      selectedFileName.value = `${files.length} ${t('fileUpload.filesSelected')}`;
    } else {
      selectedFileName.value = files[0].name;
    }
  } else {
    selectedFileName.value = "";
  }
  
  emit("change", files);
};
</script>
