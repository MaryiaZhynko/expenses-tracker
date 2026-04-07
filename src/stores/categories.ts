import { defineStore } from "pinia";
import { ref } from "vue";
import type { Category } from "@/types";

export const useCategoriesStore = defineStore("categories", () => {
  const categories = ref<Category[]>([
    // Expense categories
    {
      id: "food",
      name: "Food & Dining",
      type: "expense",
      color: "#ef4444",
      icon: "🍽️",
    },
    {
      id: "transportation",
      name: "Transportation",
      type: "expense",
      color: "#3b82f6",
      icon: "🚗",
    },
    {
      id: "rent",
      name: "Rent & Housing",
      type: "expense",
      color: "#8b5cf6",
      icon: "🏠",
    },
    {
      id: "utilities",
      name: "Utilities",
      type: "expense",
      color: "#f59e0b",
      icon: "⚡",
    },
    {
      id: "entertainment",
      name: "Entertainment",
      type: "expense",
      color: "#ec4899",
      icon: "🎬",
    },
    {
      id: "shopping",
      name: "Shopping",
      type: "expense",
      color: "#10b981",
      icon: "🛍️",
    },
    {
      id: "healthcare",
      name: "Healthcare",
      type: "expense",
      color: "#f97316",
      icon: "🏥",
    },
    {
      id: "education",
      name: "Education",
      type: "expense",
      color: "#6366f1",
      icon: "📚",
    },
    {
      id: "other-expense",
      name: "Other",
      type: "expense",
      color: "#6b7280",
      icon: "📝",
    },

    // Income categories
    {
      id: "salary",
      name: "Salary",
      type: "income",
      color: "#10b981",
      icon: "💰",
    },
    {
      id: "freelance",
      name: "Freelance",
      type: "income",
      color: "#3b82f6",
      icon: "💼",
    },
    {
      id: "investment",
      name: "Investment",
      type: "income",
      color: "#8b5cf6",
      icon: "📈",
    },
    {
      id: "business",
      name: "Business",
      type: "income",
      color: "#f59e0b",
      icon: "🏢",
    },
    {
      id: "other-income",
      name: "Other",
      type: "income",
      color: "#6b7280",
      icon: "💵",
    },
  ]);

  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID(),
    };
    categories.value.push(newCategory);
    saveToLocalStorage();
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    const index = categories.value.findIndex((c) => c.id === id);
    if (index !== -1) {
      categories.value[index] = { ...categories.value[index], ...updates };
      saveToLocalStorage();
    }
  };

  const deleteCategory = (id: string) => {
    const index = categories.value.findIndex((c) => c.id === id);
    if (index !== -1) {
      categories.value.splice(index, 1);
      saveToLocalStorage();
    }
  };

  const getExpenseCategories = () => {
    return categories.value.filter((c) => c.type === "expense");
  };

  const getIncomeCategories = () => {
    return categories.value.filter((c) => c.type === "income");
  };

  const getCategoryById = (id: string) => {
    return categories.value.find((c) => c.id === id);
  };

  const saveToLocalStorage = () => {
    localStorage.setItem(
      "expense-tracker-categories",
      JSON.stringify(categories.value)
    );
  };

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem("expense-tracker-categories");
    if (stored) {
      categories.value = JSON.parse(stored);
    }
  };

  return {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    getExpenseCategories,
    getIncomeCategories,
    getCategoryById,
    loadFromLocalStorage,
    saveToLocalStorage,
  };
});

