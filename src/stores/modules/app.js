import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    theme: 'light',
    sidebar: {
      opened: true
    },
    settings: {
      themeColor: '#4A90E2'
    }
  }),
  getters: {
    themeColor: (state) => state.settings.themeColor
  },
  actions: {
    toggleSidebar() {
      this.sidebar.opened = !this.sidebar.opened
    },
    setThemeColor(color) {
      this.settings.themeColor = color
    }
  }
})