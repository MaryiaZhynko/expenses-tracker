<template>
  <div class="space-y-6">
    <!-- Month Navigation -->
    <div class="rounded-lg shadow p-4" style="background-color: var(--color-card-bg);">
      <div class="flex items-center justify-between">
        <Button
          @click="previousMonth"
          variant="primary"
        >
          ← {{ $t('dashboard.previousMonth') }}
        </Button>
        
        <div class="text-center">
          <h3 class="text-lg font-semibold" style="color: var(--color-text-primary);">
            {{ monthStore.monthLabel }}
          </h3>
          <p class="text-sm" style="color: var(--color-text-secondary);">
            {{ monthStore.getDateRangeString() }}
          </p>
        </div>
        
        <div class="flex items-center space-x-2">
          <Button
            v-if="!monthStore.isCurrentMonth"
            @click="goToCurrentMonth"
            variant="primary"
            size="sm"
          >
            {{ $t('dashboard.today') }}
          </Button>
          <Button
            @click="nextMonth"
            variant="primary"
          >
            {{ $t('dashboard.nextMonth') }} →
          </Button>
        </div>
      </div>
    </div>

    <!-- Balance Overview -->
    <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
      <h2 class="text-2xl font-bold mb-4" style="color: var(--color-text-primary);">{{ $t('dashboard.title') }}</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center">
          <div class="text-3xl font-bold" style="color: var(--color-green-600);">
            {{ currenciesStore.formatAmount(monthBalance.totalIncome, monthBalance.currency) }}
          </div>
          <div class="text-sm" style="color: var(--color-text-secondary);">{{ $t('dashboard.totalIncome') }}</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold" style="color: var(--color-red-600);">
            {{ currenciesStore.formatAmount(monthBalance.totalExpenses, monthBalance.currency) }}
          </div>
          <div class="text-sm" style="color: var(--color-text-secondary);">{{ $t('dashboard.totalExpenses') }}</div>
        </div>
        <div class="text-center">
          <div class="text-3xl font-bold" :style="monthBalance.balance >= 0 ? { color: 'var(--color-green-600)' } : { color: 'var(--color-red-600)' }">
            {{ currenciesStore.formatAmount(monthBalance.balance, monthBalance.currency) }}
          </div>
          <div class="text-sm" style="color: var(--color-text-secondary);">{{ $t('dashboard.currentBalance') }}</div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="rounded-lg shadow" style="background-color: var(--color-card-bg);">
      <div class="px-6 py-4 border-b" style="border-color: var(--color-border);">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold" style="color: var(--color-text-primary);">{{ $t('dashboard.recentTransactions') }}</h2>
          <router-link 
            to="/add" 
            class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            {{ $t('nav.addTransaction') }}
          </router-link>
        </div>
      </div>
      <div class="divide-y" style="border-color: var(--color-border);">
        <div 
          v-for="transaction in monthTransactions" 
          :key="transaction.id"
          class="px-6 py-4 flex items-center justify-between"
        >
          <div class="flex items-center space-x-4">
            <div 
              class="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
              :style="{ backgroundColor: getCategoryColor(transaction.category) }"
            >
              {{ getCategoryIcon(transaction.category) }}
            </div>
            <div>
              <div class="font-medium" style="color: var(--color-text-primary);">{{ transaction.description || $t('common.noDescription') }}</div>
              <div class="text-sm" style="color: var(--color-text-secondary);">
                {{ getCategoryName(transaction.category) }} • {{ formatDate(transaction.date) }}
              </div>
            </div>
          </div>
          <div class="text-right">
            <div 
              class="font-semibold"
              :style="transaction.type === 'income' ? { color: 'var(--color-green-600)' } : { color: 'var(--color-red-600)' }"
            >
              {{ transaction.type === 'income' ? '+' : '-' }}{{ currenciesStore.formatAmount(transaction.amount, monthBalance.currency) }}
            </div>
            <div class="text-sm" style="color: var(--color-text-secondary);">{{ transaction.paymentMethod || 'Cash' }}</div>
          </div>
        </div>
        <div v-if="monthTransactions.length === 0" class="px-6 py-8 text-center" style="color: var(--color-text-secondary);">
          {{ $t('dashboard.noTransactions') }} <router-link to="/add" style="color: var(--color-primary);">{{ $t('dashboard.addFirstTransaction') }}</router-link>
        </div>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
        <div class="flex items-center">
          <div class="shrink-0">
            <div class="w-8 h-8 rounded-md flex items-center justify-center" style="background-color: var(--color-green-100);">
              <span class="text-lg">📈</span>
            </div>
          </div>
          <div class="ml-4">
            <div class="text-sm font-medium" style="color: var(--color-text-secondary);">{{ $t('dashboard.thisMonthIncome') }}</div>
            <div class="text-lg font-semibold" style="color: var(--color-text-primary);">
              {{ currenciesStore.formatAmount(monthBalance.totalIncome, monthBalance.currency) }}
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
        <div class="flex items-center">
          <div class="shrink-0">
            <div class="w-8 h-8 rounded-md flex items-center justify-center" style="background-color: var(--color-red-100);">
              <span class="text-lg">📉</span>
            </div>
          </div>
          <div class="ml-4">
            <div class="text-sm font-medium" style="color: var(--color-text-secondary);">{{ $t('dashboard.thisMonthExpenses') }}</div>
            <div class="text-lg font-semibold" style="color: var(--color-text-primary);">
              {{ currenciesStore.formatAmount(monthBalance.totalExpenses, monthBalance.currency) }}
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
        <div class="flex items-center">
          <div class="shrink-0">
            <div class="w-8 h-8 rounded-md flex items-center justify-center" style="background-color: var(--color-indigo-100);">
              <span class="text-lg">📊</span>
            </div>
          </div>
          <div class="ml-4">
            <div class="text-sm font-medium" style="color: var(--color-text-secondary);">{{ $t('dashboard.totalTransactions') }}</div>
            <div class="text-lg font-semibold" style="color: var(--color-text-primary);">{{ monthTransactions.length }}</div>
          </div>
        </div>
      </div>

      <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
        <div class="flex items-center">
          <div class="shrink-0">
            <div class="w-8 h-8 rounded-md flex items-center justify-center" style="background-color: var(--color-indigo-100);">
              <span class="text-lg">🔄</span>
            </div>
          </div>
          <div class="ml-4">
            <div class="text-sm font-medium" style="color: var(--color-text-secondary);">{{ $t('dashboard.recurringItems') }}</div>
            <div class="text-lg font-semibold" style="color: var(--color-text-primary);">{{ recurringCount }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrenciesStore } from '@/stores/currencies'
import { useMonthStore } from '@/stores/month'
import { format } from 'date-fns'

const { t } = useI18n()
const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const currenciesStore = useCurrenciesStore()
const monthStore = useMonthStore()

const { transactions } = transactionsStore

// Get transactions and balance for the selected month
const monthTransactions = computed(() => {
  const monthTrans = transactionsStore.getMonthTransactions(
    monthStore.monthStart,
    monthStore.monthEnd
  );
  return [...monthTrans]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

const monthBalance = computed(() => {
  return transactionsStore.getMonthBalance(
    monthStore.monthStart,
    monthStore.monthEnd
  );
});

const recurringCount = computed(() => {
  return transactions.filter(t => t.isRecurring).length
})

const previousMonth = () => {
  monthStore.previousMonth();
};

const nextMonth = () => {
  monthStore.nextMonth();
};

const goToCurrentMonth = () => {
  monthStore.goToCurrentMonth();
};

const getCategoryColor = (categoryId: string) => {
  const category = categoriesStore.getCategoryById(categoryId)
  return category?.color || '#6b7280'
}

const getCategoryIcon = (categoryId: string) => {
  const category = categoriesStore.getCategoryById(categoryId)
  return category?.icon || '📝'
}

const getCategoryName = (categoryId: string) => {
  const category = categoriesStore.getCategoryById(categoryId)
  return category?.name || t('common.unknown')
}

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM dd, yyyy')
}
</script>
