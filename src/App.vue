<template>
  <div id="app" class="min-h-screen" style="background-color: var(--color-background);">
    <nav class="shadow-sm border-b" style="background-color: var(--color-card-bg); border-color: var(--color-border);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <router-link to="/" class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">💰</span>
              </div>
              <span class="text-xl font-bold" style="color: var(--color-text-primary);">Expense Tracker</span>
            </router-link>
          </div>
          
          <div class="flex items-center space-x-4">
            <router-link 
              to="/" 
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :style="$route.name === 'Dashboard' ? { backgroundColor: 'var(--color-primary)', color: 'white', opacity: '0.9' } : { color: 'var(--color-text-secondary)' }"
            >
              {{ $t('nav.dashboard') }}
            </router-link>
            <router-link 
              to="/transactions" 
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :style="$route.name === 'Transactions' ? { backgroundColor: 'var(--color-primary)', color: 'white', opacity: '0.9' } : { color: 'var(--color-text-secondary)' }"
            >
              {{ $t('nav.transactions') }}
            </router-link>
            <router-link 
              to="/add" 
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :style="$route.name === 'AddTransaction' ? { backgroundColor: 'var(--color-primary)', color: 'white', opacity: '0.9' } : { color: 'var(--color-text-secondary)' }"
            >
              {{ $t('nav.addTransaction') }}
            </router-link>
            <router-link 
              to="/categories" 
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :style="$route.name === 'Categories' ? { backgroundColor: 'var(--color-primary)', color: 'white', opacity: '0.9' } : { color: 'var(--color-text-secondary)' }"
            >
              {{ $t('nav.categories') }}
            </router-link>
            <router-link 
              to="/settings" 
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :style="$route.name === 'Settings' ? { backgroundColor: 'var(--color-primary)', color: 'white', opacity: '0.9' } : { color: 'var(--color-text-secondary)' }"
            >
              {{ $t('nav.settings') }}
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrenciesStore } from '@/stores/currencies'
import { useThemeStore } from '@/stores/theme'
import { useMonthStore } from '@/stores/month'

const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const currenciesStore = useCurrenciesStore()
const themeStore = useThemeStore()
const monthStore = useMonthStore()

onMounted(() => {
  // Load data from localStorage
  transactionsStore.loadFromLocalStorage()
  categoriesStore.loadFromLocalStorage()
  currenciesStore.loadSelectedCurrency()
  themeStore.loadTheme()
  monthStore.loadMonthStartDay()
})
</script>

