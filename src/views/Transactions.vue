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

    <!-- Filters -->
    <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">{{ $t('transactions.type') }}</label>
          <select 
            v-model="filters.type" 
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">{{ $t('transactions.all') }}</option>
            <option value="expense">{{ $t('transactions.expenses') }}</option>
            <option value="income">{{ $t('transactions.income') }}</option>
          </select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">{{ $t('transactions.category') }}</label>
          <select 
            v-model="filters.category" 
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">{{ $t('transactions.allCategories') }}</option>
            <option 
              v-for="category in categories" 
              :key="category.id" 
              :value="category.id"
            >
              {{ category.icon }} {{ category.name }}
            </option>
          </select>
        </div>
        
        <Input
          v-model="filters.startDate"
          type="date"
          :label="$t('transactions.fromDate')"
        />
        
        <Input
          v-model="filters.endDate"
          type="date"
          :label="$t('transactions.toDate')"
        />
      </div>
      
      <div class="mt-4 flex justify-between items-center">
        <Button 
          @click="clearFilters" 
          variant="text"
          size="sm"
        >
          {{ $t('transactions.clearFilters') }}
        </Button>
        <div class="text-sm text-gray-500">
          {{ $t('transactions.transactionCount', { count: filteredTransactions.length }) }}
        </div>
      </div>
    </div>

    <!-- Transactions List -->
    <div class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">{{ $t('transactions.title') }}</h2>
          <router-link 
            to="/add" 
            class="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            {{ $t('transactions.addTransaction') }}
          </router-link>
        </div>
      </div>
      
      <div v-if="filteredTransactions.length === 0" class="px-6 py-8 text-center text-gray-500">
        {{ $t('transactions.noTransactions') }}
      </div>
      
      <div v-else class="divide-y divide-gray-200">
        <div 
          v-for="transaction in filteredTransactions" 
          :key="transaction.id"
          class="px-6 py-4 hover:bg-gray-50 transition-colors"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div 
                class="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                :style="{ backgroundColor: getCategoryColor(transaction.category) }"
              >
                {{ getCategoryIcon(transaction.category) }}
              </div>
              <div>
                <div class="font-medium text-gray-900">
                  {{ transaction.description || $t('common.noDescription') }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ getCategoryName(transaction.category) }} • {{ formatDate(transaction.date) }}
                  <span v-if="transaction.paymentMethod" class="ml-2">
                    • {{ transaction.paymentMethod }}
                  </span>
                  <span v-if="transaction.isRecurring" class="ml-2 text-primary">
                    🔄 {{ $t('transactions.recurring') }}
                  </span>
                </div>
              </div>
            </div>
            
            <div class="flex items-center space-x-4">
              <div class="text-right">
                <div 
                  class="font-semibold"
                  :class="transaction.type === 'income' ? 'text-green-600' : 'text-red-600'"
                >
                  {{ transaction.type === 'income' ? '+' : '-' }}{{ currenciesStore.formatAmount(transaction.amount, currenciesStore.selectedCurrency) }}
                </div>
              </div>
              
              <div class="flex space-x-2">
                <Button 
                  @click="editTransaction(transaction)"
                  variant="text-primary"
                  size="sm"
                >
                  {{ $t('transactions.edit') }}
                </Button>
                <Button 
                  @click="deleteTransaction(transaction.id)"
                  variant="text-danger"
                  size="sm"
                >
                  {{ $t('transactions.delete') }}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrenciesStore } from '@/stores/currencies'
import { useMonthStore } from '@/stores/month'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'
import { format } from 'date-fns'
import type { Transaction } from '@/types'

const { t } = useI18n()

const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const currenciesStore = useCurrenciesStore()
const monthStore = useMonthStore()

const { categories } = categoriesStore

const filters = reactive({
  type: '',
  category: '',
  startDate: '',
  endDate: ''
})

const filteredTransactions = computed(() => {
  // Start with transactions from the selected month
  let filtered = transactionsStore.getMonthTransactions(
    monthStore.monthStart,
    monthStore.monthEnd
  )

  if (filters.type) {
    filtered = filtered.filter(t => t.type === filters.type)
  }

  if (filters.category) {
    filtered = filtered.filter(t => t.category === filters.category)
  }

  if (filters.startDate) {
    filtered = filtered.filter(t => t.date >= filters.startDate)
  }

  if (filters.endDate) {
    filtered = filtered.filter(t => t.date <= filters.endDate)
  }

  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

const clearFilters = () => {
  filters.type = ''
  filters.category = ''
  filters.startDate = ''
  filters.endDate = ''
}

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

const editTransaction = (transaction: Transaction) => {
  // TODO: Implement edit functionality
  console.log('Edit transaction:', transaction)
}

const deleteTransaction = (id: string) => {
  if (confirm(t('transactions.deleteConfirm'))) {
    transactionsStore.deleteTransaction(id)
  }
}

const previousMonth = () => {
  monthStore.previousMonth()
}

const nextMonth = () => {
  monthStore.nextMonth()
}

const goToCurrentMonth = () => {
  monthStore.goToCurrentMonth()
}
</script>

