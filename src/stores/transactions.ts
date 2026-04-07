import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Transaction, Balance } from "@/types";

export const useTransactionsStore = defineStore("transactions", () => {
  const transactions = ref<Transaction[]>([]);
  const selectedCurrency = ref("USD");

  // Computed properties
  const expenses = computed(() =>
    transactions.value.filter((t) => t.type === "expense")
  );

  const income = computed(() =>
    transactions.value.filter((t) => t.type === "income")
  );

  const balance = computed((): Balance => {
    const totalIncome = income.value.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenses.value.reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      currency: selectedCurrency.value,
    };
  });

  // Get balance for a specific month (starts from 0)
  const getMonthBalance = (monthStart: Date, monthEnd: Date): Balance => {
    const monthTransactions = transactions.value.filter(
      (t) => {
        const transactionDate = new Date(t.date);
        return transactionDate >= monthStart && transactionDate <= monthEnd;
      }
    );

    const monthIncome = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const monthExpenses = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome: monthIncome,
      totalExpenses: monthExpenses,
      balance: monthIncome - monthExpenses,
      currency: selectedCurrency.value,
    };
  };

  // Get transactions for a specific month
  const getMonthTransactions = (monthStart: Date, monthEnd: Date) => {
    return transactions.value.filter((t) => {
      const transactionDate = new Date(t.date);
      return transactionDate >= monthStart && transactionDate <= monthEnd;
    });
  };

  // Actions
  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    transactions.value.push(newTransaction);
    saveToLocalStorage();
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const index = transactions.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      transactions.value[index] = { ...transactions.value[index], ...updates };
      saveToLocalStorage();
    }
  };

  const deleteTransaction = (id: string) => {
    const index = transactions.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      transactions.value.splice(index, 1);
      saveToLocalStorage();
    }
  };

  const getTransactionById = (id: string) => {
    return transactions.value.find((t) => t.id === id);
  };

  const getTransactionsByDateRange = (startDate: string, endDate: string) => {
    return transactions.value.filter(
      (t) => t.date >= startDate && t.date <= endDate
    );
  };

  const getTransactionsByCategory = (category: string) => {
    return transactions.value.filter((t) => t.category === category);
  };

  // Local storage persistence
  const saveToLocalStorage = () => {
    localStorage.setItem(
      "expense-tracker-transactions",
      JSON.stringify(transactions.value)
    );
  };

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem("expense-tracker-transactions");
    if (stored) {
      transactions.value = JSON.parse(stored);
    }
  };

  const setCurrency = (currency: string) => {
    selectedCurrency.value = currency;
    localStorage.setItem("expense-tracker-currency", currency);
  };

  const loadCurrency = () => {
    const stored = localStorage.getItem("expense-tracker-currency");
    if (stored) {
      selectedCurrency.value = stored;
    }
  };

  return {
    transactions,
    selectedCurrency,
    expenses,
    income,
    balance,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionById,
    getTransactionsByDateRange,
    getTransactionsByCategory,
    getMonthBalance,
    getMonthTransactions,
    loadFromLocalStorage,
    saveToLocalStorage,
    setCurrency,
    loadCurrency,
  };
});

