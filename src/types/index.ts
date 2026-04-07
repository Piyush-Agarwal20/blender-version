import { Vector3, Euler, Object3D, Material, BufferGeometry } from 'three'

export interface SceneObject {
  id: string
  name: string
  type: 'mesh' | 'light' | 'camera' | 'empty'
  position: Vector3
  rotation: Euler
  scale: Vector3
  visible: boolean
  selected: boolean
  object3D?: Object3D
  parent?: string
  children: string[]
}

export interface MeshObject extends SceneObject {
  type: 'mesh'
  geometry: BufferGeometry
  material: Material
}

export interface TransformTool {
  mode: 'select' | 'translate' | 'rotate' | 'scale'
  space: 'local' | 'world'
  snap: boolean
}

export interface ViewportCamera {
  position: Vector3
  target: Vector3
  fov: number
  near: number
  far: number
}

export interface SceneState {
  objects: Record<string, SceneObject>
  selectedObjects: string[]
  activeObject: string | null
  transformTool: TransformTool
  camera: ViewportCamera
}

export interface UIState {
  leftPanelWidth: number
  rightPanelWidth: number
  bottomPanelHeight: number
  showGrid: boolean
  showWireframe: boolean
  renderMode: 'solid' | 'material' | 'rendered'
}

export type PrimitiveType = 'cube' | 'sphere' | 'plane' | 'cylinder' | 'cone'