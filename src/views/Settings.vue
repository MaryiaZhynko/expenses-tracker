<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <!-- Theme Settings -->
    <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
      <h2 class="text-xl font-semibold mb-4" style="color: var(--color-text-primary);">{{ $t('settings.theme.title') }}</h2>
      
      <div class="space-y-6">
        <!-- Theme Mode -->
        <div>
          <label for="theme" class="block text-sm font-medium mb-2" style="color: var(--color-text-secondary);">
            {{ $t('settings.theme.selectTheme') }}
          </label>
          <select
            id="theme"
            v-model="selectedTheme"
            @change="handleThemeChange"
            class="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2"
            style="background-color: var(--color-background); border: 1px solid var(--color-border); color: var(--color-text-primary);"
          >
            <option value="light">{{ $t('settings.theme.light') }}</option>
            <option value="dark">{{ $t('settings.theme.dark') }}</option>
            <option value="auto">{{ $t('settings.theme.auto') }}</option>
          </select>
          <div class="text-sm mt-1" style="color: var(--color-text-muted);">
            {{ $t('settings.theme.description') }}
          </div>
        </div>

        <!-- Primary Color -->
        <div>
          <label class="block text-sm font-medium mb-3" style="color: var(--color-text-secondary);">
            {{ $t('settings.theme.primaryColor') }}
          </label>
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-3">
            <button
              v-for="color in primaryColorPresets"
              :key="color.value"
              @click="handleColorChange(color.value)"
              class="relative h-12 w-full rounded-md transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
              :class="selectedPrimaryColor === color.value ? 'ring-2 ring-offset-2' : ''"
              :style="{
                backgroundColor: color.light,
                border: selectedPrimaryColor === color.value ? '2px solid var(--color-text-primary)' : '1px solid var(--color-border)'
              }"
              :title="color.name"
            >
              <span v-if="selectedPrimaryColor === color.value" class="absolute inset-0 flex items-center justify-center text-white font-bold text-xs">
                ✓
              </span>
            </button>
          </div>
          <div class="text-sm mt-2" style="color: var(--color-text-muted);">
            {{ $t('settings.theme.primaryColorDescription') }}
          </div>
        </div>

        <!-- Month Start Date -->
        <div>
          <label for="monthStartDay" class="block text-sm font-medium mb-2" style="color: var(--color-text-secondary);">
            {{ $t('settings.theme.monthStartDay') }}
          </label>
          <select
            id="monthStartDay"
            v-model="monthStartDay"
            @change="handleMonthStartDayChange"
            class="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2"
            style="background-color: var(--color-background); border: 1px solid var(--color-border); color: var(--color-text-primary);"
          >
            <option v-for="day in 28" :key="day" :value="day">{{ day }}</option>
          </select>
          <div class="text-sm mt-1" style="color: var(--color-text-muted);">
            {{ $t('settings.theme.monthStartDayDescription') }}
          </div>
        </div>

        <!-- Font Size -->
        <div>
          <label class="block text-sm font-medium mb-2" style="color: var(--color-text-secondary);">
            {{ $t('settings.theme.fontSize') }}: {{ fontSize }}px
          </label>
          <Range
            v-model="fontSize"
            :label="$t('settings.theme.fontSize')"
            :description="$t('settings.theme.fontSizeDescription')"
            :min="12"
            :max="24"
            unit="px"
            :show-buttons="true"
            @update:modelValue="handleFontSizeChange"
          />
        </div>
      </div>
    </div>

    <!-- Language Settings -->
    <div class="rounded-lg shadow p-6" style="background-color: var(--color-card-bg);">
      <h2 class="text-xl font-semibold mb-4" style="color: var(--color-text-primary);">{{ $t('settings.language.title') }}</h2>
      
      <div class="space-y-4">
        <div>
          <label for="language" class="block text-sm font-medium mb-2" style="color: var(--color-text-secondary);">
            {{ $t('settings.language.selectLanguage') }}
          </label>
          <select
            id="language"
            v-model="selectedLanguage"
            @change="handleLanguageChange"
            class="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2"
            style="background-color: var(--color-background); border: 1px solid var(--color-border); color: var(--color-text-primary);"
          >
            <option value="en">{{ $t('settings.language.english') }}</option>
            <option value="ru">{{ $t('settings.language.russian') }}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Currency Settings -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('settings.currency.title') }}</h2>
      
      <div class="space-y-4">
        <div>
          <label for="currency" class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('settings.currency.defaultCurrency') }}
          </label>
          <select
            id="currency"
            v-model="selectedCurrency"
            @change="handleCurrencyChange"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option 
              v-for="currency in currencies" 
              :key="currency.code" 
              :value="currency.code"
            >
              {{ currency.symbol }} {{ currency.name }} ({{ currency.code }})
            </option>
          </select>
        </div>
        
        <div class="text-sm text-gray-500">
          {{ $t('settings.currency.description') }}
        </div>
      </div>
    </div>

    <!-- Data Management -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('settings.data.title') }}</h2>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <div class="font-medium text-gray-900">{{ $t('settings.data.export') }}</div>
            <div class="text-sm text-gray-500">{{ $t('settings.data.exportDescription') }}</div>
          </div>
          <Button 
            @click="exportData"
            variant="primary"
          >
            {{ $t('settings.data.exportButton') }}
          </Button>
        </div>
        
        <div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <div class="font-medium text-gray-900">{{ $t('settings.data.import') }}</div>
            <div class="text-sm text-gray-500">{{ $t('settings.data.importDescription') }}</div>
          </div>
          <FileUpload
            accept=".json"
            variant="success"
            :label="$t('settings.data.importButton')"
            @change="handleFileImport"
          />
        </div>
        
        <div class="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
          <div>
            <div class="font-medium text-red-900">{{ $t('settings.data.clearAll') }}</div>
            <div class="text-sm text-red-600">{{ $t('settings.data.clearAllDescription') }}</div>
          </div>
          <Button 
            @click="clearAllData"
            variant="danger"
          >
            {{ $t('settings.data.clearAllButton') }}
          </Button>
        </div>
      </div>
    </div>

    <!-- App Information -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('settings.appInfo.title') }}</h2>
      
      <div class="space-y-3 text-sm text-gray-600">
        <div class="flex justify-between">
          <span>{{ $t('settings.appInfo.version') }}:</span>
          <span>1.0.0</span>
        </div>
        <div class="flex justify-between">
          <span>{{ $t('settings.appInfo.totalTransactions') }}:</span>
          <span>{{ transactions.length }}</span>
        </div>
        <div class="flex justify-between">
          <span>{{ $t('settings.appInfo.totalCategories') }}:</span>
          <span>{{ categories.length }}</span>
        </div>
        <div class="flex justify-between">
          <span>{{ $t('settings.appInfo.dataStorage') }}:</span>
          <span>{{ $t('settings.appInfo.localStorage') }}</span>
        </div>
      </div>
    </div>

    <!-- PWA Features -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">{{ $t('settings.pwa.title') }}</h2>
      
      <div class="space-y-3 text-sm text-gray-600">
        <div class="flex items-center space-x-2">
          <span>📱</span>
          <span>{{ $t('settings.pwa.install') }}</span>
        </div>
        <div class="flex items-center space-x-2">
          <span>🔄</span>
          <span>{{ $t('settings.pwa.updates') }}</span>
        </div>
        <div class="flex items-center space-x-2">
          <span>💾</span>
          <span>{{ $t('settings.pwa.storage') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTransactionsStore } from '@/stores/transactions'
import { useCategoriesStore } from '@/stores/categories'
import { useCurrenciesStore } from '@/stores/currencies'
import { useThemeStore, primaryColorPresets } from '@/stores/theme'
import { useMonthStore } from '@/stores/month'

const { locale, t } = useI18n()
const transactionsStore = useTransactionsStore()
const categoriesStore = useCategoriesStore()
const currenciesStore = useCurrenciesStore()
const themeStore = useThemeStore()
const monthStore = useMonthStore()

const { transactions } = transactionsStore
const { categories } = categoriesStore
const { currencies, selectedCurrency } = currenciesStore

const selectedLanguage = ref(locale.value)
const selectedTheme = ref(themeStore.theme)
const selectedPrimaryColor = ref(themeStore.primaryColor)
const fontSize = ref(themeStore.fontSize)
const monthStartDay = ref(monthStore.monthStartDay)

onMounted(() => {
  const saved = localStorage.getItem('expense-tracker-language')
  if (saved && (saved === 'en' || saved === 'ru')) {
    selectedLanguage.value = saved
    locale.value = saved
  }
  selectedTheme.value = themeStore.theme
  selectedPrimaryColor.value = themeStore.primaryColor
  fontSize.value = themeStore.fontSize
  monthStartDay.value = monthStore.monthStartDay
})

const handleLanguageChange = () => {
  locale.value = selectedLanguage.value
  localStorage.setItem('expense-tracker-language', selectedLanguage.value)
}

const handleThemeChange = () => {
  themeStore.setTheme(selectedTheme.value as 'light' | 'dark' | 'auto')
}

const handleColorChange = (color: string) => {
  selectedPrimaryColor.value = color
  themeStore.setPrimaryColor(color)
}

const handleFontSizeChange = (value: number) => {
  fontSize.value = value
  themeStore.setFontSize(value)
}

const handleMonthStartDayChange = () => {
  monthStore.setMonthStartDay(monthStartDay.value)
}

const handleCurrencyChange = () => {
  currenciesStore.setSelectedCurrency(selectedCurrency)
}

const exportData = () => {
  const data = {
    transactions: transactions,
    categories: categories,
    settings: {
      currency: selectedCurrency
    },
    exportDate: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `expense-tracker-export-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const handleFileImport = (files: FileList | null) => {
  if (!files || files.length === 0) return
  
  const file = files[0]
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string)
      
      if (data.transactions) {
        transactionsStore.transactions = data.transactions
        transactionsStore.saveToLocalStorage()
      }
      
      if (data.categories) {
        categoriesStore.categories = data.categories
        categoriesStore.saveToLocalStorage()
      }
      
      if (data.settings?.currency) {
        currenciesStore.setSelectedCurrency(data.settings.currency)
      }
      
      alert(t('settings.data.importSuccess'))
    } catch (error) {
      alert(t('settings.data.importError'))
    }
  }
  reader.readAsText(file)
}

const clearAllData = () => {
  const { t } = useI18n()
  if (confirm(t('settings.data.clearAllConfirm'))) {
    transactionsStore.transactions = []
    categoriesStore.categories = []
    transactionsStore.saveToLocalStorage()
    categoriesStore.saveToLocalStorage()
    alert('All data has been cleared.')
  }
}
</script>

