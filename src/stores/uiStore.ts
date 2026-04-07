import { create } from 'zustand'
import { UIState } from '../types'

interface UIStore extends UIState {
  setLeftPanelWidth: (width: number) => void
  setRightPanelWidth: (width: number) => void
  setBottomPanelHeight: (height: number) => void
  toggleGrid: () => void
  toggleWireframe: () => void
  setRenderMode: (mode: UIState['renderMode']) => void
}

export const useUIStore = create<UIStore>((set) => ({
  leftPanelWidth: 300,
  rightPanelWidth: 300,
  bottomPanelHeight: 200,
  showGrid: true,
  showWireframe: false,
  renderMode: 'solid',

  setLeftPanelWidth: (width) => set({ leftPanelWidth: width }),
  setRightPanelWidth: (width) => set({ rightPanelWidth: width }),
  setBottomPanelHeight: (height) => set({ bottomPanelHeight: height }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  toggleWireframe: () => set((state) => ({ showWireframe: !state.showWireframe })),
  setRenderMode: (mode) => set({ renderMode: mode }),
}))