<template>
  <label class="flex items-center cursor-pointer">
    <input 
      :id="id"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      type="radio" 
      class="mr-2"
      :class="inputClasses"
      :style="inputStyles"
      @change="$emit('update:modelValue', value)"
    >
    <span :class="labelClasses" :style="labelStyles">
      <slot />
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  modelValue: string | number;
  value: string | number;
  id?: string;
  disabled?: boolean;
  labelClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  labelClass: "text-sm",
});

defineEmits<{
  "update:modelValue": [value: string | number];
}>();

const inputClasses = computed(() => {
  const classes = ["cursor-pointer"];
  if (props.disabled) {
    classes.push("opacity-50", "cursor-not-allowed");
  }
  return classes.join(" ");
});

const inputStyles = computed(() => {
  return {
    accentColor: "var(--color-primary)",
  };
});

const labelClasses = computed(() => {
  return props.labelClass;
});

const labelStyles = computed(() => {
  return {
    color: props.disabled ? "var(--color-text-muted)" : "var(--color-text-secondary)",
  };
});
</script>
