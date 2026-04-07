import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { format, startOfMonth, endOfMonth, addMonths, subMonths, setDate, getDate } from "date-fns";

export const useMonthStore = defineStore("month", () => {
  const currentMonth = ref<Date>(new Date());
  const monthStartDay = ref<number>(1); // Default to 1st of month

  // Get month boundaries based on custom start day
  const getMonthStart = (date: Date): Date => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = monthStartDay.value;
    const currentDay = date.getDate();
    
    // If start day is 1, use standard month start
    if (day === 1) {
      return startOfMonth(date);
    }
    
    // Calculate the start date of the current period
    // If current day is before the start day, the period started in the previous month
    if (currentDay < day) {
      // Period started in previous month
      const prevMonth = subMonths(date, 1);
      return new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day);
    } else {
      // Period started this month
      return new Date(year, month, day);
    }
  };

  const getMonthEnd = (date: Date): Date => {
    const start = getMonthStart(date);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);
    end.setDate(end.getDate() - 1);
    return end;
  };

  // Get start and end dates for the currently selected month
  const monthStart = computed(() => getMonthStart(currentMonth.value));
  const monthEnd = computed(() => getMonthEnd(currentMonth.value));

  // Format month for display
  const monthLabel = computed(() => {
    return format(currentMonth.value, "MMMM yyyy");
  });

  // Check if current month is the actual current month
  const isCurrentMonth = computed(() => {
    const now = new Date();
    const currentStart = getMonthStart(now);
    const selectedStart = getMonthStart(currentMonth.value);
    return (
      currentStart.getFullYear() === selectedStart.getFullYear() &&
      currentStart.getMonth() === selectedStart.getMonth()
    );
  });

  // Navigate to next month
  const nextMonth = () => {
    currentMonth.value = addMonths(currentMonth.value, 1);
  };

  // Navigate to previous month
  const previousMonth = () => {
    currentMonth.value = subMonths(currentMonth.value, 1);
  };

  // Navigate to current month
  const goToCurrentMonth = () => {
    currentMonth.value = new Date();
  };

  // Set month start day
  const setMonthStartDay = (day: number) => {
    if (day >= 1 && day <= 28) {
      monthStartDay.value = day;
      localStorage.setItem("expense-tracker-month-start-day", day.toString());
    }
  };

  // Load month start day from localStorage
  const loadMonthStartDay = () => {
    const stored = localStorage.getItem("expense-tracker-month-start-day");
    if (stored) {
      const day = parseInt(stored, 10);
      if (day >= 1 && day <= 28) {
        monthStartDay.value = day;
      }
    }
  };

  // Get date range string for display
  const getDateRangeString = () => {
    const start = monthStart.value;
    const end = monthEnd.value;
    return `${format(start, "MMM d")} - ${format(end, "MMM d, yyyy")}`;
  };

  return {
    currentMonth,
    monthStartDay,
    monthStart,
    monthEnd,
    monthLabel,
    isCurrentMonth,
    nextMonth,
    previousMonth,
    goToCurrentMonth,
    setMonthStartDay,
    loadMonthStartDay,
    getDateRangeString,
  };
});
