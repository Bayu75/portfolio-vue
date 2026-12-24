import { ref, computed } from "vue";
import { translations } from "../data/translations";

const savedLang = localStorage.getItem("lang") || "id";
const locale = ref(savedLang);

document.documentElement.lang = savedLang;

export function useLanguage() {
  const setLanguage = (lang) => {
    locale.value = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  };

  const toggleLanguage = () => {
    setLanguage(locale.value === "id" ? "en" : "id");
  };

  const t = computed(() => translations[locale.value]);

  return {
    locale,
    setLanguage,
    toggleLanguage,
    t,
  };
}