import { create } from 'zustand'
import { Vector3, Euler } from 'three'
import { SceneState, SceneObject, TransformTool, ViewportCamera } from '../types'

interface SceneStore extends SceneState {
  addObject: (object: SceneObject) => void
  removeObject: (id: string) => void
  selectObject: (id: string) => void
  selectMultiple: (ids: string[]) => void
  clearSelection: () => void
  updateObject: (id: string, updates: Partial<any>) => void
  setTransformTool: (tool: Partial<TransformTool>) => void
  updateCamera: (camera: Partial<ViewportCamera>) => void
  getSelectedObjects: () => SceneObject[]
}

export const useSceneStore = create<SceneStore>((set, get) => ({
  objects: {},
  selectedObjects: [],
  activeObject: null,
  transformTool: {
    mode: 'select',
    space: 'local',
    snap: false,
  },
  camera: {
    position: new Vector3(10, 10, 10),
    target: new Vector3(0, 0, 0),
    fov: 50,
    near: 0.1,
    far: 1000,
  },

  addObject: (object) =>
    set((state) => ({
      objects: { ...state.objects, [object.id]: object },
    })),

  removeObject: (id) =>
    set((state) => {
      const newObjects = { ...state.objects }
      delete newObjects[id]
      return {
        objects: newObjects,
        selectedObjects: state.selectedObjects.filter((objId) => objId !== id),
        activeObject: state.activeObject === id ? null : state.activeObject,
      }
    }),

  selectObject: (id) =>
    set({
      selectedObjects: [id],
      activeObject: id,
    }),

  selectMultiple: (ids) =>
    set({
      selectedObjects: ids,
      activeObject: ids[ids.length - 1] || null,
    }),

  clearSelection: () =>
    set({
      selectedObjects: [],
      activeObject: null,
    }),

  updateObject: (id, updates) =>
    set((state) => ({
      objects: {
        ...state.objects,
        [id]: { ...state.objects[id], ...updates },
      },
    })),

  setTransformTool: (tool) =>
    set((state) => ({
      transformTool: { ...state.transformTool, ...tool },
    })),

  updateCamera: (camera) =>
    set((state) => ({
      camera: { ...state.camera, ...camera },
    })),

  getSelectedObjects: () => {
    const state = get()
    return state.selectedObjects.map((id) => state.objects[id]).filter(Boolean)
  },
}))