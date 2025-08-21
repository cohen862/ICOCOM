/**
 * Sidebar 컴포넌트
 * 좌측 사이드바 네비게이션 메뉴
 * 업로드된 디자인의 "메뉴" 섹션을 구현
 */

import React, { useState, useEffect } from 'react'
import { Menu, Button } from 'antd'
import { useLocation } from 'react-router-dom'
import {
  HomeOutlined,
  RiseOutlined,
  FireOutlined,
  SearchOutlined,
  HeartOutlined,
  UserOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
  BellOutlined,
  TrophyOutlined,
  BarChartOutlined,
  CalendarOutlined,
  StarOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons'

// 타입 정의
interface SidebarProps {
  collapsed?: boolean
  onMenuClick?: (key: string) => void
  onCollapseToggle?: (collapsed: boolean) => void
  className?: string
}

interface MenuItem {
  key: string
  icon: React.ReactNode
  label: string
  badge?: number
  children?: MenuItem[]
}

/**
 * Sidebar 컴포넌트
 * 업로드된 이미지의 좌측 "메뉴" 디자인을 참고하여 구현
 */
const Sidebar: React.FC<SidebarProps> = ({
  collapsed = false,
  onMenuClick,
  onCollapseToggle,
  className = ''
}) => {

  const location = useLocation()
  const [selectedKey, setSelectedKey] = useState('home')

  // 현재 경로에 따라 선택된 메뉴 키 설정
  useEffect(() => {
    const path = location.pathname
    switch (path) {
      case '/':
        setSelectedKey('trending-ico')
        break
      case '/home':
        setSelectedKey('home')
        break
      case '/ranking':
        setSelectedKey('ranking')
        break
      case '/search':
        setSelectedKey('search')
        break
      default:
        setSelectedKey('home')
    }
  }, [location.pathname])

  // 메뉴 아이템 정의 (이미지 디자인 참고)
  const menuItems: MenuItem[] = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: '홈'
    },
    {
      key: 'trending-ico',
      icon: <FireOutlined />,
      label: '점수가 높은 ICO',
      badge: 5
    },
    {
      key: 'trending-presale',
      icon: <RiseOutlined />,
      label: '트래픽 높은 프리세일',
      badge: 3
    },
    {
      key: 'ranking',
      icon: <TrophyOutlined />,
      label: 'ICO 랭킹'
    },
    {
      key: 'charts',
      icon: <BarChartOutlined />,
      label: '차트 분석'
    },
    {
      key: 'search',
      icon: <SearchOutlined />,
      label: '프로젝트 검색'
    },
    {
      key: 'calendar',
      icon: <CalendarOutlined />,
      label: 'ICO 캘린더'
    },
    {
      key: 'favorites',
      icon: <HeartOutlined />,
      label: '관심 목록',
      badge: 8
    },
    {
      key: 'portfolio',
      icon: <StarOutlined />,
      label: '내 포트폴리오'
    },
    {
      key: 'notifications',
      icon: <BellOutlined />,
      label: '알림',
      badge: 12
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '프로필'
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '설정'
    },
    {
      key: 'help',
      icon: <QuestionCircleOutlined />,
      label: '도움말'
    }
  ]

  // 메뉴 클릭 핸들러
  const handleMenuClick = ({ key }: { key: string }) => {
    setSelectedKey(key)
    onMenuClick?.(key)
  }

  // 접기/펼치기 토글
  const handleCollapseToggle = () => {
    const newCollapsed = !collapsed
    onCollapseToggle?.(newCollapsed)
  }

  // Ant Design Menu 아이템 형태로 변환
  const antMenuItems = menuItems.map(item => ({
    key: item.key,
    icon: item.icon,
    label: (
      <div style={menuLabelStyle}>
        <span>{item.label}</span>
        {item.badge && (
          <span style={badgeStyle}>{item.badge}</span>
        )}
      </div>
    )
  }))

  return (
    <div 
      className={className}
      style={sidebarStyle}
    >
      {/* 헤더 영역 */}
      <div style={headerStyle}>
        {!collapsed && (
          <div style={logoSectionStyle}>
            <h2 style={menuTitleStyle}>메뉴</h2>
          </div>
        )}
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={handleCollapseToggle}
          style={collapseButtonStyle}
        />
      </div>

      {/* 메뉴 영역 */}
      <div style={menuContainerStyle}>
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={handleMenuClick}
          inlineCollapsed={collapsed}
          items={antMenuItems}
          style={menuStyle}
        />
      </div>

      {/* 하단 정보 (접혀있지 않을 때만) */}
      {!collapsed && (
        <div style={footerStyle}>
          <div style={statusInfoStyle}>
            <div style={statusItemStyle}>
              <span style={statusLabelStyle}>총 ICO</span>
              <span style={statusValueStyle}>247개</span>
            </div>
            <div style={statusItemStyle}>
              <span style={statusLabelStyle}>진행중</span>
              <span style={statusValueStyle}>89개</span>
            </div>
            <div style={statusItemStyle}>
              <span style={statusLabelStyle}>예정</span>
              <span style={statusValueStyle}>158개</span>
            </div>
          </div>
          
          <div style={versionInfoStyle}>
            <span>ICOCOM v1.0</span>
          </div>
        </div>
      )}
    </div>
  )
}

// 스타일 정의 (업로드된 이미지의 디자인 참고)
const sidebarStyle: React.CSSProperties = {
  height: '100%',
  background: 'linear-gradient(180deg, #f9a8d4 0%, #f472b6 100%)',
  borderRight: '1px solid #ec4899',
  boxShadow: '2px 0 8px rgba(0, 0, 0, 0.06)',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.2s ease',
  position: 'relative',
  zIndex: 100,
  width: '100%'
}

const headerStyle: React.CSSProperties = {
  padding: '20px',
  borderBottom: '1px solid #ec4899',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  minHeight: '70px'
}

const logoSectionStyle: React.CSSProperties = {
  flex: 1
}

const menuTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#ffffff',
  margin: 0
}

const collapseButtonStyle: React.CSSProperties = {
  color: '#ffffff',
  fontSize: '1.1rem'
}

const menuContainerStyle: React.CSSProperties = {
  flex: 1,
  overflow: 'auto'
}

const menuStyle: React.CSSProperties = {
  border: 'none',
  background: 'transparent'
}

// 메뉴 선택 스타일을 위한 전역 CSS 추가
const menuSelectionStyles = `
.ant-menu-item-selected {
  background-color: rgba(255, 255, 255, 0.2) !important;
  border-right: 3px solid #ffffff !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
}

.ant-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

.ant-menu-item {
  color: #ffffff !important;
  font-weight: 500;
}

.ant-menu-item-selected {
  color: #ffffff !important;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1) !important;
}

.ant-menu-item:hover {
  color: #ffffff !important;
}

.ant-menu-inline .ant-menu-item::after {
  border-right: none !important;
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const existingStyle = document.getElementById('sidebar-menu-styles')
  if (!existingStyle) {
    const styleElement = document.createElement('style')
    styleElement.id = 'sidebar-menu-styles'
    styleElement.innerHTML = menuSelectionStyles
    document.head.appendChild(styleElement)
  }
}

const menuLabelStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%'
}

const badgeStyle: React.CSSProperties = {
  backgroundColor: '#ec4899',
  color: 'white',
  borderRadius: '10px',
  padding: '2px 8px',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  minWidth: '20px',
  textAlign: 'center'
}

const footerStyle: React.CSSProperties = {
  padding: '20px',
  borderTop: '1px solid #ec4899',
  background: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)'
}

const statusInfoStyle: React.CSSProperties = {
  marginBottom: '16px'
}

const statusItemStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px'
}

const statusLabelStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: '#fdf2f8'
}

const statusValueStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: '#ffffff'
}

const versionInfoStyle: React.CSSProperties = {
  textAlign: 'center',
  fontSize: '0.8rem',
  color: '#fdf2f8',
  paddingTop: '12px',
  borderTop: '1px solid #ec4899'
}

export default Sidebar
