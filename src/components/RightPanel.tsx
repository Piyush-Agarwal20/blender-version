import React from 'react'
import { Card, Space, Switch, Select } from 'antd'
import { useUIStore } from '../stores/uiStore'
import { useSceneStore } from '../stores/sceneStore'
import { MaterialEditor } from './MaterialEditor'
import { HelpPanel } from './HelpPanel'

export const RightPanel: React.FC = () => {
  const { 
    showGrid, 
    showWireframe, 
    renderMode, 
    toggleGrid, 
    toggleWireframe, 
    setRenderMode 
  } = useUIStore()
  
  const { transformTool, setTransformTool } = useSceneStore()

  return (
    <div style={{ height: '100%', background: '#262626' }}>
      <Card
        title="Transform Tools"
        size="small"
        style={{ background: '#262626', border: 'none' }}
        headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
        bodyStyle={{ padding: '12px', background: '#262626' }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <label style={{ color: '#fff', marginBottom: 8, display: 'block' }}>Mode</label>
            <Select
              value={transformTool.mode}
              onChange={(mode) => setTransformTool({ mode })}
              style={{ width: '100%' }}
              options={[
                { value: 'select', label: 'Select' },
                { value: 'translate', label: 'Move' },
                { value: 'rotate', label: 'Rotate' },
                { value: 'scale', label: 'Scale' },
              ]}
            />
          </div>
          
          <div>
            <label style={{ color: '#fff', marginBottom: 8, display: 'block' }}>Space</label>
            <Select
              value={transformTool.space}
              onChange={(space) => setTransformTool({ space })}
              style={{ width: '100%' }}
              options={[
                { value: 'local', label: 'Local' },
                { value: 'world', label: 'Global' },
              ]}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ color: '#fff' }}>Snap</label>
            <Switch
              checked={transformTool.snap}
              onChange={(snap) => setTransformTool({ snap })}
            />
          </div>
        </Space>
      </Card>

      <Card
        title="Viewport Settings"
        size="small"
        style={{ background: '#262626', border: 'none', borderTop: '1px solid #333' }}
        headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
        bodyStyle={{ padding: '12px', background: '#262626' }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ color: '#fff' }}>Show Grid</label>
            <Switch checked={showGrid} onChange={toggleGrid} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ color: '#fff' }}>Wireframe</label>
            <Switch checked={showWireframe} onChange={toggleWireframe} />
          </div>

          <div>
            <label style={{ color: '#fff', marginBottom: 8, display: 'block' }}>Render Mode</label>
            <Select
              value={renderMode}
              onChange={setRenderMode}
              style={{ width: '100%' }}
              options={[
                { value: 'solid', label: 'Solid' },
                { value: 'material', label: 'Material Preview' },
                { value: 'rendered', label: 'Rendered' },
              ]}
            />
          </div>
        </Space>
      </Card>

      <MaterialEditor />
      
      <HelpPanel />
    </div>
  )
}