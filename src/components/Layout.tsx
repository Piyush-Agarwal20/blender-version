import React from 'react'
import { Layout as AntLayout } from 'antd'
import { TopToolbar } from './TopToolbar'
import { LeftPanel } from './LeftPanel'
import { RightPanel } from './RightPanel'
import { Viewport3D } from './Viewport3D'
import { useUIStore } from '../stores/uiStore'

const { Header, Content, Sider } = AntLayout

export const Layout: React.FC = () => {
  const { leftPanelWidth, rightPanelWidth } = useUIStore()

  return (
    <AntLayout style={{ height: '100vh', background: '#1a1a1a' }}>
      <Header style={{ padding: 0, height: 'auto', background: '#1f1f1f' }}>
        <TopToolbar />
      </Header>
      
      <AntLayout style={{ background: '#1a1a1a' }}>
        <Sider
          width={leftPanelWidth}
          style={{ background: '#262626', borderRight: '1px solid #333' }}
          theme="dark"
        >
          <LeftPanel />
        </Sider>
        
        <Content style={{ background: '#2d2d2d', position: 'relative' }}>
          <Viewport3D />
        </Content>
        
        <Sider
          width={rightPanelWidth}
          style={{ background: '#262626', borderLeft: '1px solid #333' }}
          theme="dark"
        >
          <RightPanel />
        </Sider>
      </AntLayout>
    </AntLayout>
  )
}