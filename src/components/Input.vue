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
    <div class="relative">
      <input
        :id="id"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :min="min"
        :max="max"
        :step="step"
        :class="inputClasses"
        :style="inputStyles"
        @input="handleInput"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      >
      <div 
        v-if="suffix" 
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
      >
        <span :style="{ color: 'var(--color-text-muted)' }" class="text-sm">{{ suffix }}</span>
      </div>
    </div>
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
  type?: "text" | "number" | "email" | "password" | "date" | "time" | "tel" | "url";
  label?: string;
  placeholder?: string;
  description?: string;
  suffix?: string;
  required?: boolean;
  disabled?: boolean;
  min?: string | number;
  max?: string | number;
  step?: string | number;
}

const props = withDefaults(defineProps<Props>(), {
  type: "text",
  required: false,
  disabled: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | number];
  blur: [event: FocusEvent];
  focus: [event: FocusEvent];
}>();

const inputClasses = computed(() => {
  const classes = [
    "w-full",
    "px-3",
    "py-2",
    "rounded-md",
    "focus:outline-none",
    "focus:ring-2",
  ];
  
  if (props.suffix) {
    classes.push("pr-12");
  }
  
  if (props.disabled) {
    classes.push("opacity-50", "cursor-not-allowed");
  }
  
  return classes.join(" ");
});

const inputStyles = computed(() => {
  return {
    backgroundColor: "var(--color-background)",
    border: "1px solid var(--color-border)",
    color: "var(--color-text-primary)",
    "--tw-ring-color": "var(--color-primary)",
  };
});

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (props.type === "number") {
    const value = target.valueAsNumber || target.value;
    emit("update:modelValue", value);
  } else {
    emit("update:modelValue", target.value);
  }
};
</script>
