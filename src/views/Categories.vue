<template>
  <div class="space-y-6">
    <!-- Add Category Form -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('categories.addNew') }}</h2>
      <form @submit.prevent="handleAddCategory" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            id="categoryName"
            v-model="newCategory.name"
            type="text"
            :label="$t('categories.categoryName')"
            :placeholder="$t('categories.categoryNamePlaceholder')"
            :required="true"
          />
          
          <div>
            <label for="categoryType" class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('categories.type') }}
            </label>
            <select
              id="categoryType"
              v-model="newCategory.type"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="expense">{{ $t('addTransaction.expense') }}</option>
              <option value="income">{{ $t('addTransaction.income') }}</option>
            </select>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="categoryColor" class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('categories.color') }}
            </label>
            <div class="flex space-x-2">
              <input
                id="categoryColor"
                v-model="newCategory.color"
                type="color"
                class="w-10 h-10 border border-gray-300 rounded-md cursor-pointer"
              >
              <input
                v-model="newCategory.color"
                type="text"
                class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="#000000"
              >
            </div>
          </div>
          
          <div>
            <label for="categoryIcon" class="block text-sm font-medium mb-2" style="color: var(--color-text-secondary);">
              {{ $t('categories.icon') }}
            </label>
            <select
              id="categoryIcon"
              v-model="newCategory.icon"
              class="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2"
            >
              <option
                v-for="emoji in categoryEmojis"
                :key="emoji.value"
                :value="emoji.value"
              >
                {{ emoji.value }} {{ $t(emoji.labelKey) }}
              </option>
            </select>
          </div>
        </div>
        
        <div class="flex justify-end">
          <Button type="submit" variant="primary">
            {{ $t('categories.addNew') }}
          </Button>
        </div>
      </form>
    </div>

    <!-- Expense Categories -->
    <div class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200">
        <h2 class="text-xl font-semibold text-gray-900">{{ $t('categories.expenseCategories') }}</h2>
      </div>
      <div class="p-6">
        <div v-if="expenseCategories.length === 0" class="text-center text-gray-500 py-8">
          {{ $t('categories.noExpenseCategories') }}
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="category in expenseCategories" 
            :key="category.id"
            class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div class="flex items-center space-x-3">
              <div 
                class="w-8 h-8 rounded-full flex items-center justify-center text-white text-lg"
                :style="{ backgroundColor: category.color }"
              >
                {{ category.icon }}
              </div>
              <div>
                <div class="font-medium text-gray-900">{{ category.name }}</div>
                <div class="text-sm text-gray-500">
                  {{ $t('categories.transactionCount', { count: getTransactionCount(category.id) }) }}
                </div>
              </div>
            </div>
            <Button 
              @click="deleteCategory(category.id)"
              variant="text-danger"
              size="sm"
            >
              {{ $t('categories.delete') }}
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Income Categories -->
    <div class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200">
        <h2 class="text-xl font-semibold text-gray-900">{{ $t('categories.incomeCategories') }}</h2>
      </div>
      <div class="p-6">
        <div v-if="incomeCategories.length === 0" class="text-center text-gray-500 py-8">
          {{ $t('categories.noIncomeCategories') }}
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="category in incomeCategories" 
            :key="category.id"
            class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div class="flex items-center space-x-3">
              <div 
                class="w-8 h-8 rounded-full flex items-center justify-center text-white text-lg"
                :style="{ backgroundColor: category.color }"
              >
                {{ category.icon }}
              </div>
              <div>
                <div class="font-medium text-gray-900">{{ category.name }}</div>
                <div class="text-sm text-gray-500">
                  {{ getTransactionCount(category.id) }} transaction(s)
                </div>
              </div>
            </div>
            <button 
              @click="deleteCategory(category.id)"
              class="text-red-600 hover:text-red-900 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCategoriesStore } from '@/stores/categories'
import { useTransactionsStore } from '@/stores/transactions'
import { categoryEmojis } from '@/settings/emojis'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'

const { t } = useI18n()

const categoriesStore = useCategoriesStore()
const transactionsStore = useTransactionsStore()

const { categories } = categoriesStore
const { transactions } = transactionsStore

const newCategory = reactive({
  name: '',
  type: 'expense' as 'expense' | 'income',
  color: '#6b7280',
  icon: '📝'
})

const expenseCategories = computed(() => {
  return categories.filter(c => c.type === 'expense')
})

const incomeCategories = computed(() => {
  return categories.filter(c => c.type === 'income')
})

const getTransactionCount = (categoryId: string) => {
  return transactions.filter(t => t.category === categoryId).length
}

const handleAddCategory = () => {
  categoriesStore.addCategory(newCategory)
  
  // Reset form
  newCategory.name = ''
  newCategory.type = 'expense'
  newCategory.color = '#6b7280'
  newCategory.icon = '📝'
}

const deleteCategory = (id: string) => {
  if (confirm(t('categories.deleteConfirm'))) {
    categoriesStore.deleteCategory(id)
  }
}
</script>

