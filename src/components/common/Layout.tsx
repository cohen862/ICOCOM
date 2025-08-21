/**
 * Layout 컴포넌트
 * 웹사이트의 전체 레이아웃을 담당하는 컴포넌트
 * Header, Footer, 메인 컨텐츠 영역을 관리
 */

import React, { useState } from 'react'
import { ConfigProvider, Layout as AntLayout } from 'antd'
import koKR from 'antd/locale/ko_KR'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Sidebar from './Sidebar'

// 타입 정의
interface LayoutProps {
  children: React.ReactNode
  className?: string
  showHeader?: boolean
  showFooter?: boolean
  showSidebar?: boolean
  fullWidth?: boolean
  // Header 관련 props
  onSearchChange?: (value: string) => void
  onMenuClick?: (key: string) => void
  isAuthenticated?: boolean
  userName?: string
  userAvatar?: string
  notificationCount?: number
  // Footer 관련 props
  onFooterLinkClick?: (key: string) => void
}

/**
 * Layout 컴포넌트
 * 전체 페이지의 구조를 정의하고 공통 요소들을 관리
 */
const Layout: React.FC<LayoutProps> = ({
  children,
  className = '',
  showHeader = true,
  showFooter = true,
  showSidebar = true,
  fullWidth = false,
  // Header props
  onSearchChange,
  onMenuClick,
  isAuthenticated = false,
  userName,
  userAvatar,
  notificationCount = 0,
  // Footer props
  onFooterLinkClick
}) => {

  // 사이드바 상태 관리
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  // 메인 컨텐츠 스타일
  const mainContentStyle: React.CSSProperties = {
    minHeight: 'calc(100vh - 64px)', // 헤더 높이를 제외한 최소 높이
    display: 'flex',
    flexDirection: 'column'
  }

  // 컨테이너 스타일
  const containerStyle: React.CSSProperties = {
    maxWidth: fullWidth ? '100%' : '1200px',
    margin: '0 auto',
    padding: fullWidth ? '0' : '0 1rem',
    flex: '1 0 auto' // 푸터를 하단에 고정시키기 위한 flex 설정
  }

  // 사이드바 접기/펼치기 핸들러
  const handleSidebarToggle = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed)
  }

  return (
    <ConfigProvider
      locale={koKR}
      theme={{
        token: {
          // Ant Design 커스텀 테마
          colorPrimary: '#1a365d',
          borderRadius: 8,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        },
        components: {
          // 컴포넌트별 커스텀 스타일
          Button: {
            borderRadius: 8,
            fontWeight: 500,
          },
          Input: {
            borderRadius: 8,
          },
          Card: {
            borderRadius: 12,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          },
          Table: {
            borderRadius: 12,
            headerBg: '#f8fafc',
            headerColor: '#374151',
            headerSplitColor: '#e5e7eb',
          },
          Modal: {
            borderRadius: 12,
          },
          Dropdown: {
            borderRadius: 8,
          }
        }
      }}
    >
      <div style={layoutWrapperStyle} className={className}>
        {/* 헤더 */}
        {showHeader && (
          <Header
            onSearchChange={onSearchChange}
            onMenuClick={onMenuClick}
            isAuthenticated={isAuthenticated}
            userName={userName}
            userAvatar={userAvatar}
            notificationCount={notificationCount}
          />
        )}

        {/* 메인 컨텐츠 영역 */}
        <AntLayout style={layoutContentStyle}>
          {/* 사이드바 */}
          {showSidebar && (
            <AntLayout.Sider
              width={sidebarCollapsed ? 80 : 280}
              style={siderStyle}
              trigger={null}
              collapsible
              collapsed={sidebarCollapsed}
            >
              <Sidebar
                collapsed={sidebarCollapsed}
                onMenuClick={onMenuClick}
                onCollapseToggle={handleSidebarToggle}
              />
            </AntLayout.Sider>
          )}

          {/* 컨텐츠 영역 */}
          <AntLayout.Content style={contentStyle}>
            <div style={containerStyle}>
              {children}
            </div>
          </AntLayout.Content>
        </AntLayout>

        {/* 푸터 */}
        {showFooter && (
          <Footer
            onLinkClick={onFooterLinkClick}
          />
        )}
      </div>
    </ConfigProvider>
  )
}

// 스타일 정의
const layoutWrapperStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f7fafc'
}

const layoutContentStyle: React.CSSProperties = {
  minHeight: 'calc(100vh - 64px)', // 헤더 높이 제외
  background: 'transparent'
}

const siderStyle: React.CSSProperties = {
  background: 'transparent',
  borderRight: 'none'
}

const contentStyle: React.CSSProperties = {
  background: 'transparent',
  padding: 0,
  overflow: 'auto'
}

// Layout의 특수 변형들을 위한 추가 컴포넌트들
export const CenteredLayout: React.FC<Omit<LayoutProps, 'showHeader' | 'showFooter'>> = (props) => (
  <Layout 
    {...props}
    showHeader={false}
    showFooter={false}
  >
    <div style={centeredContentStyle}>
      {props.children}
    </div>
  </Layout>
)

export const FullWidthLayout: React.FC<LayoutProps> = (props) => (
  <Layout 
    {...props}
    fullWidth={true}
  />
)

export const MinimalLayout: React.FC<Omit<LayoutProps, 'showFooter'>> = (props) => (
  <Layout 
    {...props}
    showFooter={false}
  />
)

const centeredContentStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: '2rem'
}

// 레이아웃 관련 유틸리티 훅
export const useLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)
  const [userName, setUserName] = React.useState<string>()
  const [userAvatar, setUserAvatar] = React.useState<string>()
  const [notificationCount, setNotificationCount] = React.useState(0)

  // 검색 처리
  const handleSearchChange = React.useCallback((value: string) => {
    console.log('Search:', value)
    // TODO: 실제 검색 로직 구현
  }, [])

  // 메뉴 클릭 처리
  const handleMenuClick = React.useCallback((key: string) => {
    console.log('Menu clicked:', key)
    
    // 검색 처리
    if (key.startsWith('search:')) {
      const searchQuery = key.replace('search:', '')
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      return
    }
    
    switch (key) {
      case 'home':
        navigate('/home')
        break
      case 'trending-ico':
        navigate('/')
        break
      case 'trending-presale':
        navigate('/')
        break
      case 'ranking':
        navigate('/ranking')
        break
      case 'search':
        navigate('/search')
        break
      case 'charts':
        // TODO: 차트 페이지로 이동
        console.log('Charts page')
        break
      case 'calendar':
        // TODO: 캘린더 페이지로 이동
        console.log('Calendar page')
        break
      case 'favorites':
        // TODO: 위시리스트 페이지로 이동
        console.log('Favorites page')
        break
      case 'portfolio':
        // TODO: 포트폴리오 페이지로 이동
        console.log('Portfolio page')
        break
      case 'notifications':
        // TODO: 알림 페이지로 이동
        console.log('Notifications page')
        break
      case 'profile':
        // TODO: 프로필 페이지로 이동
        console.log('Profile page')
        break
      case 'settings':
        // TODO: 설정 페이지로 이동
        console.log('Settings page')
        break
      case 'help':
        // TODO: 도움말 페이지로 이동
        console.log('Help page')
        break
      case 'logout':
        // TODO: 로그아웃 처리
        setIsAuthenticated(false)
        setUserName(undefined)
        setUserAvatar(undefined)
        break
      default:
        if (key.startsWith('search:')) {
          const searchQuery = key.replace('search:', '')
          // TODO: 검색 결과 페이지로 이동
          console.log('Searching for:', searchQuery)
        }
        break
    }
  }, [navigate])

  // 푸터 링크 처리
  const handleFooterLinkClick = React.useCallback((key: string) => {
    console.log('Footer link clicked:', key)
    // TODO: 푸터 링크 처리 로직 구현
  }, [])

  return {
    isAuthenticated,
    userName,
    userAvatar,
    notificationCount,
    handleSearchChange,
    handleMenuClick,
    handleFooterLinkClick,
    // 상태 업데이트 함수들 (인증 관련)
    setIsAuthenticated,
    setUserName,
    setUserAvatar,
    setNotificationCount
  }
}

export default Layout
