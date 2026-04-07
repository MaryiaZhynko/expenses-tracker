import { createI18n } from "vue-i18n";
import en from "./locales/en";
import ru from "./locales/ru";

const messages = {
  en,
  ru,
};

// Get saved language from localStorage or default to browser language
const getDefaultLocale = (): string => {
  const saved = localStorage.getItem("expense-tracker-language");
  if (saved && (saved === "en" || saved === "ru")) {
    return saved;
  }
  
  // Try to detect browser language
  const browserLang = navigator.language.split("-")[0];
  if (browserLang === "ru") {
    return "ru";
  }
  
  return "en";
};

export const i18n = createI18n({
  legacy: false,
  locale: getDefaultLocale(),
  fallbackLocale: "en",
  messages,
});

export default i18n;
