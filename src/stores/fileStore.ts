import { create } from 'zustand'
import { exportScene, importScene, downloadFile, uploadFile } from '../utils/fileIO'
import { useSceneStore } from './sceneStore'

interface FileStore {
  currentFileName: string | null
  isModified: boolean
  setFileName: (name: string) => void
  setModified: (modified: boolean) => void
  saveScene: () => void
  loadScene: () => Promise<void>
  newScene: () => void
  exportSceneAs: () => void
}

export const useFileStore = create<FileStore>((set, get) => ({
  currentFileName: null,
  isModified: false,

  setFileName: (name) => set({ currentFileName: name }),
  setModified: (modified) => set({ isModified: modified }),

  saveScene: () => {
    const sceneState = useSceneStore.getState()
    const sceneJson = exportScene(sceneState)
    const fileName = get().currentFileName || `scene_${Date.now()}.blend-lite`
    
    downloadFile(sceneJson, fileName)
    set({ currentFileName: fileName, isModified: false })
  },

  loadScene: async () => {
    try {
      const content = await uploadFile()
      const { objects, camera } = importScene(content)
      
      // Update scene store
      const sceneStore = useSceneStore.getState()
      
      // Clear current scene
      Object.keys(sceneStore.objects).forEach(id => {
        sceneStore.removeObject(id)
      })
      
      // Load new objects
      Object.values(objects).forEach((obj: any) => {
        sceneStore.addObject(obj)
      })
      
      // Update camera
      sceneStore.updateCamera(camera)
      
      set({ isModified: false, currentFileName: null })
    } catch (error) {
      console.error('Failed to load scene:', error)
      alert('Failed to load scene file. Please check the file format.')
    }
  },

  newScene: () => {
    const sceneStore = useSceneStore.getState()
    
    // Clear current scene
    Object.keys(sceneStore.objects).forEach(id => {
      sceneStore.removeObject(id)
    })
    
    // Reset camera
    sceneStore.updateCamera({
      position: { x: 10, y: 10, z: 10 } as any,
      target: { x: 0, y: 0, z: 0 } as any,
      fov: 50,
      near: 0.1,
      far: 1000,
    })
    
    set({ currentFileName: null, isModified: false })
  },

  exportSceneAs: () => {
    const sceneState = useSceneStore.getState()
    const sceneJson = exportScene(sceneState)
    const fileName = `scene_export_${Date.now()}.blend-lite`
    
    downloadFile(sceneJson, fileName)
  },
}))