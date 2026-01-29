import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

/**
 * Modal types
 */
export type ModalType =
  | 'none'
  | 'accusation'
  | 'notebook'
  | 'clue_detail'
  | 'character_info'
  | 'rules'
  | 'settings'
  | 'confirm'

/**
 * Sidebar panel types
 */
export type SidebarPanel = 'none' | 'notebook' | 'players' | 'log'

/**
 * UI store state interface
 */
interface UIStore {
  // State
  activeModal: ModalType
  modalData: Record<string, unknown> | null
  activeSidebar: SidebarPanel
  isNotebookOpen: boolean
  isPlayerPanelOpen: boolean
  isLogOpen: boolean
  isMobileMenuOpen: boolean
  selectedLocationId: string | null
  selectedClueId: string | null
  hoveredLocationId: string | null
  toast: ToastMessage | null

  // Actions
  openModal: (modal: ModalType, data?: Record<string, unknown>) => void
  closeModal: () => void
  toggleSidebar: (panel: SidebarPanel) => void
  closeSidebar: () => void
  toggleNotebook: () => void
  togglePlayerPanel: () => void
  toggleLog: () => void
  toggleMobileMenu: () => void
  selectLocation: (locationId: string | null) => void
  selectClue: (clueId: string | null) => void
  setHoveredLocation: (locationId: string | null) => void
  showToast: (message: string, type?: ToastType, duration?: number) => void
  hideToast: () => void
}

/**
 * Toast message types
 */
export type ToastType = 'info' | 'success' | 'warning' | 'error'

export interface ToastMessage {
  message: string
  type: ToastType
  duration: number
}

/**
 * UI store using Zustand
 * Manages UI state like modals, sidebars, and selections
 */
export const useUIStore = create<UIStore>()(
  devtools((set) => ({
    // Initial state
    activeModal: 'none',
    modalData: null,
    activeSidebar: 'none',
    isNotebookOpen: false,
    isPlayerPanelOpen: true,
    isLogOpen: false,
    isMobileMenuOpen: false,
    selectedLocationId: null,
    selectedClueId: null,
    hoveredLocationId: null,
    toast: null,

    // Open modal
    openModal: (modal: ModalType, data?: Record<string, unknown>) => {
      set({
        activeModal: modal,
        modalData: data || null,
      })
    },

    // Close modal
    closeModal: () => {
      set({
        activeModal: 'none',
        modalData: null,
      })
    },

    // Toggle sidebar
    toggleSidebar: (panel: SidebarPanel) => {
      set((state) => ({
        activeSidebar: state.activeSidebar === panel ? 'none' : panel,
      }))
    },

    // Close sidebar
    closeSidebar: () => {
      set({ activeSidebar: 'none' })
    },

    // Toggle notebook
    toggleNotebook: () => {
      set((state) => ({
        isNotebookOpen: !state.isNotebookOpen,
        activeSidebar: !state.isNotebookOpen ? 'notebook' : 'none',
      }))
    },

    // Toggle player panel
    togglePlayerPanel: () => {
      set((state) => ({
        isPlayerPanelOpen: !state.isPlayerPanelOpen,
      }))
    },

    // Toggle log
    toggleLog: () => {
      set((state) => ({
        isLogOpen: !state.isLogOpen,
      }))
    },

    // Toggle mobile menu
    toggleMobileMenu: () => {
      set((state) => ({
        isMobileMenuOpen: !state.isMobileMenuOpen,
      }))
    },

    // Select location
    selectLocation: (locationId: string | null) => {
      set({ selectedLocationId: locationId })
    },

    // Select clue
    selectClue: (clueId: string | null) => {
      set({
        selectedClueId: clueId,
        activeModal: clueId ? 'clue_detail' : 'none',
      })
    },

    // Set hovered location
    setHoveredLocation: (locationId: string | null) => {
      set({ hoveredLocationId: locationId })
    },

    // Show toast
    showToast: (message: string, type: ToastType = 'info', duration: number = 3000) => {
      set({
        toast: {
          message,
          type,
          duration,
        },
      })

      // Auto-hide toast
      setTimeout(() => {
        set({ toast: null })
      }, duration)
    },

    // Hide toast
    hideToast: () => {
      set({ toast: null })
    },
  }))
)
