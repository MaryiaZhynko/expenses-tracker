import { defineStore } from "pinia";
import { ref } from "vue";
import type { Currency } from "@/types";

export const useCurrenciesStore = defineStore("currencies", () => {
  const currencies = ref<Currency[]>([
    { code: "USD", name: "US Dollar", symbol: "$", rate: 1 },
    { code: "EUR", name: "Euro", symbol: "€", rate: 0.85 },
    { code: "GBP", name: "British Pound", symbol: "£", rate: 0.73 },
    { code: "JPY", name: "Japanese Yen", symbol: "¥", rate: 110 },
    { code: "CAD", name: "Canadian Dollar", symbol: "C$", rate: 1.25 },
    { code: "AUD", name: "Australian Dollar", symbol: "A$", rate: 1.35 },
    { code: "CHF", name: "Swiss Franc", symbol: "CHF", rate: 0.92 },
    { code: "CNY", name: "Chinese Yuan", symbol: "¥", rate: 6.45 },
    { code: "INR", name: "Indian Rupee", symbol: "₹", rate: 74.5 },
    { code: "BRL", name: "Brazilian Real", symbol: "R$", rate: 5.2 },
  ]);

  const selectedCurrency = ref("USD");

  const getCurrencyByCode = (code: string) => {
    return currencies.value.find((c) => c.code === code);
  };

  const convertAmount = (
    amount: number,
    fromCurrency: string,
    toCurrency: string
  ) => {
    const from = getCurrencyByCode(fromCurrency);
    const to = getCurrencyByCode(toCurrency);

    if (!from || !to) return amount;

    // Convert to USD first, then to target currency
    const usdAmount = amount / from.rate;
    return usdAmount * to.rate;
  };

  const formatAmount = (amount: number, currencyCode: string) => {
    const currency = getCurrencyByCode(currencyCode);
    if (!currency) return `${amount.toFixed(2)}`;

    return `${currency.symbol}${amount.toFixed(2)}`;
  };

  const setSelectedCurrency = (code: string) => {
    selectedCurrency.value = code;
    localStorage.setItem("expense-tracker-selected-currency", code);
  };

  const loadSelectedCurrency = () => {
    const stored = localStorage.getItem("expense-tracker-selected-currency");
    if (stored) {
      selectedCurrency.value = stored;
    }
  };

  return {
    currencies,
    selectedCurrency,
    getCurrencyByCode,
    convertAmount,
    formatAmount,
    setSelectedCurrency,
    loadSelectedCurrency,
  };
});

