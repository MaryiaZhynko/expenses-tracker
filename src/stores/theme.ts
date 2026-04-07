import { defineStore } from "pinia";
import { ref, watch } from "vue";

type Theme = "light" | "dark" | "auto";

export interface PrimaryColor {
  name: string;
  value: string;
  light: string;
  dark: string;
}

export const primaryColorPresets: PrimaryColor[] = [
  { name: "Indigo", value: "indigo", light: "#4f46e5", dark: "#818cf8" },
  { name: "Blue", value: "blue", light: "#3b82f6", dark: "#60a5fa" },
  { name: "Purple", value: "purple", light: "#8b5cf6", dark: "#a78bfa" },
  { name: "Pink", value: "pink", light: "#ec4899", dark: "#f472b6" },
  { name: "Red", value: "red", light: "#ef4444", dark: "#f87171" },
  { name: "Orange", value: "orange", light: "#f97316", dark: "#fb923c" },
  { name: "Green", value: "green", light: "#22c55e", dark: "#4ade80" },
  { name: "Teal", value: "teal", light: "#14b8a6", dark: "#2dd4bf" },
  { name: "Cyan", value: "cyan", light: "#06b6d4", dark: "#22d3ee" },
];

export const useThemeStore = defineStore("theme", () => {
  const theme = ref<Theme>("auto");
  const isDark = ref(false);
  const primaryColor = ref<string>("indigo");
  const fontSize = ref<number>(16); // Base font size in pixels

  // Get system preference
  const getSystemPreference = (): boolean => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  // Apply theme to document
  const applyTheme = (dark: boolean) => {
    isDark.value = dark;
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
    applyPrimaryColor();
  };

  // Apply primary color
  const applyPrimaryColor = () => {
    const colorPreset = primaryColorPresets.find(c => c.value === primaryColor.value);
    if (colorPreset) {
      document.documentElement.style.setProperty(
        "--et-primary-color",
        isDark.value ? colorPreset.dark : colorPreset.light
      );
      document.documentElement.style.setProperty(
        "--et-primary-color-light",
        isDark.value ? colorPreset.light : colorPreset.light
      );
      document.documentElement.style.setProperty(
        "--et-primary-color-dark",
        isDark.value ? colorPreset.dark : colorPreset.dark
      );
    }
  };

  // Apply font size
  const applyFontSize = () => {
    document.documentElement.style.setProperty("--et-font-size-base", `${fontSize.value}px`);
    // Calculate relative sizes
    document.documentElement.style.setProperty("--et-font-size-sm", `${fontSize.value * 0.875}px`);
    document.documentElement.style.setProperty("--et-font-size-lg", `${fontSize.value * 1.125}px`);
    document.documentElement.style.setProperty("--et-font-size-xl", `${fontSize.value * 1.25}px`);
    document.documentElement.style.setProperty("--et-font-size-2xl", `${fontSize.value * 1.5}px`);
  };

  // Update theme based on current setting
  const updateTheme = () => {
    if (theme.value === "auto") {
      applyTheme(getSystemPreference());
    } else {
      applyTheme(theme.value === "dark");
    }
  };

  // Load theme from localStorage
  const loadTheme = () => {
    const stored = localStorage.getItem("expense-tracker-theme");
    if (stored && (stored === "light" || stored === "dark" || stored === "auto")) {
      theme.value = stored as Theme;
    }
    
    const storedColor = localStorage.getItem("expense-tracker-primary-color");
    if (storedColor && primaryColorPresets.some(c => c.value === storedColor)) {
      primaryColor.value = storedColor;
    }
    
    const storedFontSize = localStorage.getItem("expense-tracker-font-size");
    if (storedFontSize) {
      const size = parseInt(storedFontSize, 10);
      if (size >= 12 && size <= 24) {
        fontSize.value = size;
      }
    }
    
    updateTheme();
    applyPrimaryColor();
    applyFontSize();
  };

  // Set theme
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
    localStorage.setItem("expense-tracker-theme", newTheme);
    updateTheme();
  };

  // Set primary color
  const setPrimaryColor = (color: string) => {
    if (primaryColorPresets.some(c => c.value === color)) {
      primaryColor.value = color;
      localStorage.setItem("expense-tracker-primary-color", color);
      applyPrimaryColor();
    }
  };

  // Set font size
  const setFontSize = (size: number) => {
    if (size >= 12 && size <= 24) {
      fontSize.value = size;
      localStorage.setItem("expense-tracker-font-size", size.toString());
      applyFontSize();
    }
  };

  // Increase font size
  const increaseFontSize = () => {
    if (fontSize.value < 24) {
      setFontSize(fontSize.value + 1);
    }
  };

  // Decrease font size
  const decreaseFontSize = () => {
    if (fontSize.value > 12) {
      setFontSize(fontSize.value - 1);
    }
  };

  // Watch for system preference changes (for auto mode)
  if (typeof window !== "undefined") {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", () => {
      if (theme.value === "auto") {
        updateTheme();
      }
    });
  }

  return {
    theme,
    isDark,
    primaryColor,
    fontSize,
    setTheme,
    setPrimaryColor,
    setFontSize,
    increaseFontSize,
    decreaseFontSize,
    loadTheme,
  };
});
