import React from 'react'
import { Card, Typography, Space, Divider } from 'antd'

const { Text, Title } = Typography

export const HelpPanel: React.FC = () => {
  return (
    <Card
      title="Keyboard Shortcuts"
      size="small"
      style={{ background: '#262626', border: 'none', borderTop: '1px solid #333' }}
      headStyle={{ background: '#1f1f1f', color: '#fff', border: 'none' }}
      bodyStyle={{ padding: '12px', background: '#262626' }}
    >
      <Space direction="vertical" style={{ width: '100%' }}>
        <div>
          <Title level={5} style={{ color: '#fff', margin: '0 0 8px 0' }}>Transform</Title>
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>G - Grab/Move</Text><br />
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>R - Rotate</Text><br />
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>S - Scale</Text><br />
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>Tab - Select Mode</Text>
        </div>
        
        <Divider style={{ margin: '12px 0', borderColor: '#434343' }} />
        
        <div>
          <Title level={5} style={{ color: '#fff', margin: '0 0 8px 0' }}>Objects</Title>
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>Shift+A - Add Object</Text><br />
          <Text style={{ color: '#b3b3b3', fontSize: '12px' }}>X/Del - Delete</Text>
        </div>
        
        <Divider style={{ margin: '12px 0', borderColor: '#434343' }} />
        
        <div>
          <Title level={5} style={{ color: '#fff', margin: '0 0 8px 0' }}>Tips</Title>
          <Text style={{ color: '#999', fontSize: '11px' }}>
            Click objects to select them. Use transform tools to manipulate selected objects.
          </Text>
        </div>
      </Space>
    </Card>
  )
}