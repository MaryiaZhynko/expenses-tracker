<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    :style="buttonStyles"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "primary" | "secondary" | "danger" | "success" | "outline" | "text" | "text-danger" | "text-primary";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  type: "button",
  disabled: false,
  fullWidth: false,
});

defineEmits<{
  click: [event: MouseEvent];
}>();

const buttonClasses = computed(() => {
  const classes = [
    "font-medium",
    "transition-colors",
    "focus:outline-none",
  ];

  // Text variants don't need rounded corners or padding
  if (props.variant !== "text" && props.variant !== "text-danger" && props.variant !== "text-primary") {
    classes.push("rounded-md", "focus:ring-2", "focus:ring-offset-2");
  } else {
    classes.push("hover:underline");
  }

  // Size classes (only for non-text variants)
  if (props.variant !== "text" && props.variant !== "text-danger" && props.variant !== "text-primary") {
    if (props.size === "sm") {
      classes.push("px-3", "py-1.5", "text-xs");
    } else if (props.size === "md") {
      classes.push("px-4", "py-2", "text-sm");
    } else if (props.size === "lg") {
      classes.push("px-6", "py-3", "text-base");
    }
  } else {
    // Text variants use size for font size only
    if (props.size === "sm") {
      classes.push("text-xs");
    } else if (props.size === "md") {
      classes.push("text-sm");
    } else if (props.size === "lg") {
      classes.push("text-base");
    }
  }

  // Width
  if (props.fullWidth) {
    classes.push("w-full");
  }

  // Disabled state
  if (props.disabled) {
    classes.push("opacity-50", "cursor-not-allowed");
  } else {
    classes.push("cursor-pointer");
  }

  return classes.join(" ");
});

const buttonStyles = computed(() => {
  const styles: Record<string, string> = {};

  // Variant styles
  if (props.variant === "primary") {
    styles.backgroundColor = "var(--color-primary)";
    styles.color = "white";
    styles.border = "none";
    if (!props.disabled) {
      styles.cursor = "pointer";
    }
  } else if (props.variant === "secondary") {
    styles.backgroundColor = "var(--color-gray-200)";
    styles.color = "var(--color-text-primary)";
    styles.border = "1px solid var(--color-border)";
  } else if (props.variant === "danger") {
    styles.backgroundColor = "var(--color-red-600)";
    styles.color = "white";
    styles.border = "none";
  } else if (props.variant === "success") {
    styles.backgroundColor = "var(--color-green-600)";
    styles.color = "white";
    styles.border = "none";
  } else if (props.variant === "outline") {
    styles.backgroundColor = "transparent";
    styles.color = "var(--color-primary)";
    styles.border = "1px solid var(--color-primary)";
  } else if (props.variant === "text") {
    styles.backgroundColor = "transparent";
    styles.color = "var(--color-text-secondary)";
    styles.border = "none";
    styles.padding = "0";
  } else if (props.variant === "text-danger") {
    styles.backgroundColor = "transparent";
    styles.color = "var(--color-red-600)";
    styles.border = "none";
    styles.padding = "0";
  } else if (props.variant === "text-primary") {
    styles.backgroundColor = "transparent";
    styles.color = "var(--color-primary)";
    styles.border = "none";
    styles.padding = "0";
  }

  // Focus ring color
  if (props.variant === "primary" || props.variant === "outline" || props.variant === "text-primary") {
    styles["--tw-ring-color"] = "var(--color-primary)";
  } else if (props.variant === "danger" || props.variant === "text-danger") {
    styles["--tw-ring-color"] = "var(--color-red-600)";
  } else if (props.variant === "success") {
    styles["--tw-ring-color"] = "var(--color-green-600)";
  }

  // Hover styles for text variants
  if (props.variant === "text" && !props.disabled) {
    styles["--hover-color"] = "var(--color-text-primary)";
  } else if (props.variant === "text-danger" && !props.disabled) {
    styles["--hover-color"] = "var(--color-red-700)";
  } else if (props.variant === "text-primary" && !props.disabled) {
    styles["--hover-color"] = "var(--color-indigo-700)";
  }

  return styles;
});
</script>
