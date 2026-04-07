<template>
  <div>
    <label 
      v-if="label" 
      :for="id" 
      class="block text-sm font-medium mb-2"
      :style="{ color: 'var(--color-text-secondary)' }"
    >
      {{ label }}: {{ modelValue }}{{ unit }}
    </label>
    <div class="flex items-center space-x-4">
      <Button
        v-if="showButtons"
        :disabled="modelValue <= min"
        variant="primary"
        size="sm"
        @click="decrease"
      >
        {{ $t('range.decrease') }}
      </Button>
      <div class="flex-1">
        <input
          :id="id"
          :value="modelValue"
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :disabled="disabled"
          :class="rangeClasses"
          :style="rangeStyles"
          @input="handleInput"
        >
      </div>
      <Button
        v-if="showButtons"
        :disabled="modelValue >= max"
        variant="primary"
        size="sm"
        @click="increase"
      >
        {{ $t('range.increase') }}
      </Button>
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
import Button from "./Button.vue";

interface Props {
  modelValue: number;
  id?: string;
  label?: string;
  description?: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  showButtons?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  step: 1,
  unit: "",
  disabled: false,
  showButtons: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: number];
}>();

const rangeClasses = computed(() => {
  const classes = ["w-full"];
  if (props.disabled) {
    classes.push("opacity-50", "cursor-not-allowed");
  }
  return classes.join(" ");
});

const rangeStyles = computed(() => {
  return {
    accentColor: "var(--color-primary)",
  };
});

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", Number(target.value));
};

const decrease = () => {
  if (props.modelValue > props.min) {
    const newValue = Math.max(props.min, props.modelValue - props.step);
    emit("update:modelValue", newValue);
  }
};

const increase = () => {
  if (props.modelValue < props.max) {
    const newValue = Math.min(props.max, props.modelValue + props.step);
    emit("update:modelValue", newValue);
  }
};
</script>
