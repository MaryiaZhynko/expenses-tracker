<template>
  <div>
    <label 
      v-if="label" 
      :for="id" 
      class="block text-sm font-medium mb-2"
      :style="{ color: 'var(--color-text-secondary)' }"
    >
      {{ label }}
    </label>
    <select
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      :required="required"
      :class="selectClasses"
      :style="selectStyles"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option 
        v-if="placeholder" 
        value=""
        disabled
      >
        {{ placeholder }}
      </option>
      <slot />
    </select>
    <div 
      v-if="description" 
      class="text-sm mt-1"
      :style="{ color: 'var(--color-text-muted)' }"
    >
      {{ description }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  modelValue: string | number;
  id?: string;
  label?: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false,
});

defineEmits<{
  "update:modelValue": [value: string | number];
}>();

const selectClasses = computed(() => {
  const classes = [
    "w-full",
    "px-3",
    "py-2",
    "rounded-md",
    "focus:outline-none",
    "focus:ring-2",
  ];
  
  if (props.disabled) {
    classes.push("opacity-50", "cursor-not-allowed");
  }
  
  return classes.join(" ");
});

const selectStyles = computed(() => {
  return {
    backgroundColor: "var(--color-background)",
    border: "1px solid var(--color-border)",
    color: "var(--color-text-primary)",
    "--tw-ring-color": "var(--color-primary)",
  };
});
</script>
