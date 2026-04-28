import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  Budget,
  BudgetFilterState,
  BudgetStats,
  BudgetTrend,
  Language
} from '@/types'

interface AppStore {
  theme: 'dark' | 'light'
  language: Language
  searchQuery: string
  notifications: boolean
  offline: boolean
  unreadCount: number
  isSearchOpen: boolean
  isNotificationsOpen: boolean

  budgets: Budget[]
  budgetTrends: BudgetTrend[]
  budgetFilters: BudgetFilterState
  budgetStats: BudgetStats
  selectedBudgetId: string | null

  setTheme: (theme: 'dark' | 'light') => void
  toggleTheme: () => void
  setLanguage: (language: Language) => void
  setSearchQuery: (query: string) => void
  setNotifications: (notifications: boolean) => void
  setOffline: (offline: boolean) => void
  openSearch: () => void
  closeSearch: () => void
  toggleNotifications: () => void
  closeNotifications: () => void

  setBudgets: (budgets: Budget[]) => void
  setBudgetTrends: (budgetTrends: BudgetTrend[]) => void
  setBudgetFilters: (filters: Partial<BudgetFilterState>) => void
  setBudgetStats: (stats: Partial<BudgetStats>) => void
  setSelectedBudgetId: (budgetId: string | null) => void
  resetBudgetSlice: () => void
}

const defaultBudgetFilters: BudgetFilterState = {
  query: '',
  states: [],
  districts: [],
  statuses: [],
  anomalyOnly: false,
  financialYear: undefined
}

const defaultBudgetStats: BudgetStats = {
  totalBudgets: 0,
  totalSanctioned: 0,
  totalSpent: 0,
  averageUtilization: 0,
  anomalyCount: 0,
  delayedCount: 0
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      language: 'en',
      searchQuery: '',
      notifications: true,
      offline: false,
      unreadCount: 3,
      isSearchOpen: false,
      isNotificationsOpen: false,

      budgets: [],
      budgetTrends: [],
      budgetFilters: defaultBudgetFilters,
      budgetStats: defaultBudgetStats,
      selectedBudgetId: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setLanguage: (language) => set({ language }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setNotifications: (notifications) => set({ notifications }),
      setOffline: (offline) => set({ offline }),
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
      toggleNotifications: () => set((state) => ({ isNotificationsOpen: !state.isNotificationsOpen })),
      closeNotifications: () => set({ isNotificationsOpen: false }),

      setBudgets: (budgets) => set({ budgets }),
      setBudgetTrends: (budgetTrends) => set({ budgetTrends }),
      setBudgetFilters: (filters) =>
        set((state) => ({
          budgetFilters: { ...state.budgetFilters, ...filters }
        })),
      setBudgetStats: (stats) =>
        set((state) => ({
          budgetStats: { ...state.budgetStats, ...stats }
        })),
      setSelectedBudgetId: (selectedBudgetId) => set({ selectedBudgetId }),
      resetBudgetSlice: () =>
        set({
          budgets: [],
          budgetTrends: [],
          budgetFilters: defaultBudgetFilters,
          budgetStats: defaultBudgetStats,
          selectedBudgetId: null
        })
    }),
    {
      name: 'road-watch-store',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        searchQuery: state.searchQuery,
        notifications: state.notifications,
        offline: state.offline,
        unreadCount: state.unreadCount,
        isSearchOpen: state.isSearchOpen,
        isNotificationsOpen: state.isNotificationsOpen,
        selectedBudgetId: state.selectedBudgetId
      })
    }
  )
)

export default useAppStore
