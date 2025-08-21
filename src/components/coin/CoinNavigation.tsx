/**
 * CoinNavigation 컴포넌트
 * 코인 상세 페이지의 탭 네비게이션
 */

import React from 'react'
import { Tabs } from 'antd'
import { 
  BarChartOutlined,
  GlobalOutlined,
  FileTextOutlined,
  TeamOutlined,
  BankOutlined
} from '@ant-design/icons'
import type { CoinDetailTab } from '../../types/coin'

const { TabPane } = Tabs

interface CoinNavigationProps {
  activeTab: CoinDetailTab
  onTabChange: (key: string) => void
  className?: string
}

const CoinNavigation: React.FC<CoinNavigationProps> = ({
  activeTab,
  onTabChange,
  className = ''
}) => {
  return (
    <div className={className} style={containerStyle}>
      <Tabs
        activeKey={activeTab}
        onChange={onTabChange}
        style={tabsStyle}
        size="small"
      >
        <TabPane
          tab={
            <span style={tabStyle}>
              <BarChartOutlined />
              Overview
            </span>
          }
          key="overview"
        />
        <TabPane
          tab={
            <span style={tabStyle}>
              <GlobalOutlined />
              시장
            </span>
          }
          key="market"
        />
        <TabPane
          tab={
            <span style={tabStyle}>
              <FileTextOutlined />
              뉴스
            </span>
          }
          key="news"
        />
        <TabPane
          tab={
            <span style={tabStyle}>
              <TeamOutlined />
              커뮤니티
            </span>
          }
          key="community"
        />
        <TabPane
          tab={
            <span style={tabStyle}>
              <BankOutlined />
              이자농사
            </span>
          }
          key="yield"
        />
      </Tabs>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderBottom: '1px solid #e5e7eb'
}

const tabsStyle: React.CSSProperties = {
  margin: 0
}

const tabStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '14px'
}

export default CoinNavigation
