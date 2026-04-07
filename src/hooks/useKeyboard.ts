import { useEffect } from 'react'
import { useSceneStore } from '../stores/sceneStore'
import { createPrimitiveMesh } from '../utils/primitives'

export const useKeyboardControls = () => {
  const { setTransformTool, addObject, selectedObjects, removeObject } = useSceneStore()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent default only for our shortcuts
      if (event.target === document.body) {
        switch (event.key.toLowerCase()) {
          case 'g':
            event.preventDefault()
            setTransformTool({ mode: 'translate' })
            break
          case 'r':
            event.preventDefault()
            setTransformTool({ mode: 'rotate' })
            break
          case 's':
            event.preventDefault()
            setTransformTool({ mode: 'scale' })
            break
          case 'tab':
            event.preventDefault()
            setTransformTool({ mode: 'select' })
            break
          case 'delete':
          case 'x':
            event.preventDefault()
            if (selectedObjects.length > 0) {
              selectedObjects.forEach(id => removeObject(id))
            }
            break
          case 'a':
            if (event.shiftKey) {
              event.preventDefault()
              addObject(createPrimitiveMesh('cube', 'Cube'))
            }
            break
          default:
            break
        }
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      // Reset to select mode when transform key is released
      if (['g', 'r', 's'].includes(event.key.toLowerCase()) && event.target === document.body) {
        setTimeout(() => {
          setTransformTool({ mode: 'select' })
        }, 100)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [setTransformTool, addObject, selectedObjects, removeObject])
}