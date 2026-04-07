<template>
  <div class="max-w-2xl mx-auto">
    <div class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200">
        <h2 class="text-xl font-semibold text-gray-900">{{ $t('addTransaction.title') }}</h2>
      </div>
      
      <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
        <!-- Transaction Type -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">{{ $t('addTransaction.transactionType') }}</label>
          <div class="flex space-x-4">
            <Radio 
              v-model="form.type" 
              value="expense"
            >
              {{ $t('addTransaction.expense') }}
            </Radio>
            <Radio 
              v-model="form.type" 
              value="income"
            >
              {{ $t('addTransaction.income') }}
            </Radio>
          </div>
        </div>

        <!-- Amount -->
        <Input
          id="amount"
          v-model="form.amount"
          type="number"
          :label="$t('addTransaction.amount')"
          placeholder="0.00"
          step="0.01"
          :min="0"
          :required="true"
          :suffix="currenciesStore.selectedCurrency"
        />

        <!-- Category -->
        <div>
          <label for="category" class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('addTransaction.category') }}
          </label>
          <select
            id="category"
            v-model="form.category"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">{{ $t('addTransaction.selectCategory') }}</option>
            <option 
              v-for="category in availableCategories" 
              :key="category.id" 
              :value="category.id"
            >
              {{ category.icon }} {{ category.name }}
            </option>
          </select>
        </div>

        <!-- Date -->
        <Input
          id="date"
          v-model="form.date"
          type="date"
          :label="$t('addTransaction.date')"
          :required="true"
        />

        <!-- Description -->
        <Input
          id="description"
          v-model="form.description"
          type="text"
          :label="$t('addTransaction.description')"
          :placeholder="$t('addTransaction.descriptionPlaceholder')"
        />

        <!-- Payment Method -->
        <div>
          <label for="paymentMethod" class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('addTransaction.paymentMethod') }}
          </label>
          <select
            id="paymentMethod"
            v-model="form.paymentMethod"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">{{ $t('addTransaction.selectPaymentMethod') }}</option>
            <option value="cash">{{ $t('addTransaction.cash') }}</option>
            <option value="card">{{ $t('addTransaction.card') }}</option>
            <option value="bank">{{ $t('addTransaction.bank') }}</option>
            <option value="digital">{{ $t('addTransaction.digital') }}</option>
            <option value="other">{{ $t('addTransaction.other') }}</option>
          </select>
        </div>

        <!-- Recurring Transaction -->
        <div>
          <Checkbox v-model="form.isRecurring">
            {{ $t('addTransaction.isRecurring') }}
          </Checkbox>
        </div>

        <!-- Recurring Pattern (shown when isRecurring is true) -->
        <div v-if="form.isRecurring" class="space-y-4 pl-6 border-l-2 border-gray-200">
          <Select
            id="frequency"
            v-model="form.recurringPattern.frequency"
            :label="$t('addTransaction.recurringPattern.frequency')"
          >
            <option value="daily">{{ $t('addTransaction.frequency.daily') }}</option>
            <option value="weekly">{{ $t('addTransaction.frequency.weekly') }}</option>
            <option value="monthly">{{ $t('addTransaction.frequency.monthly') }}</option>
            <option value="yearly">{{ $t('addTransaction.frequency.yearly') }}</option>
          </Select>

          <div>
            <label for="interval" class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('addTransaction.recurringPattern.interval') }}
            </label>
            <input
              id="interval"
              v-model.number="form.recurringPattern.interval"
              type="number"
              min="1"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
          </div>

          <div>
            <label for="endDate" class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('addTransaction.recurringPattern.endDate') }}
            </label>
            <input
              id="endDate"
              v-model="form.recurringPattern.endDate"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
          </div>
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end space-x-4">
          <router-link 
            to="/" 
            class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {{ $t('addTransaction.cancel') }}
          </router-link>
          <Button type="submit" variant="primary">
            {{ $t('addTransaction.add') }}
          </Button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrenciesStore } from '@/stores/currencies'
import Button from '@/components/Button.vue'
import Radio from '@/components/Radio.vue'
import Checkbox from '@/components/Checkbox.vue'
import Select from '@/components/Select.vue'
import Input from '@/components/Input.vue'
import type { Transaction } from '@/types'

const router = useRouter()
const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const currenciesStore = useCurrenciesStore()

const form = reactive({
  type: 'expense' as 'expense' | 'income',
  amount: 0,
  category: '',
  date: new Date().toISOString().split('T')[0],
  description: '',
  paymentMethod: '',
  isRecurring: false,
  recurringPattern: {
    frequency: 'monthly' as 'daily' | 'weekly' | 'monthly' | 'yearly',
    interval: 1,
    endDate: ''
  }
})

const availableCategories = computed(() => {
  return categoriesStore.categories.filter(c => c.type === form.type)
})

const handleSubmit = () => {
  const transaction: Omit<Transaction, 'id'> = {
    type: form.type,
    amount: form.amount,
    category: form.category,
    date: form.date,
    description: form.description || undefined,
    paymentMethod: form.paymentMethod || undefined,
    isRecurring: form.isRecurring,
    recurringPattern: form.isRecurring ? form.recurringPattern : undefined
  }

  transactionsStore.addTransaction(transaction)
  router.push('/')
}
</script>

