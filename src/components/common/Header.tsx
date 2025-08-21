/**
 * Header 컴포넌트
 * 웹사이트 상단에 위치하는 네비게이션 바
 * 로고, 메뉴, 검색, 사용자 정보 등을 포함
 */

import React, { useState } from 'react'
import { Button, Input, Dropdown, Avatar, Badge } from 'antd'
import { 
  SearchOutlined, 
  MenuOutlined, 
  BellOutlined, 
  UserOutlined, 
  SettingOutlined,
  LogoutOutlined,
  HeartOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'

// 타입 정의
interface HeaderProps {
  onSearchChange?: (value: string) => void
  onMenuClick?: (key: string) => void
  isAuthenticated?: boolean
  userName?: string
  userAvatar?: string
  notificationCount?: number
}

/**
 * Header 컴포넌트
 * 반응형 디자인으로 모바일과 데스크톱에서 모두 동작
 */
const Header: React.FC<HeaderProps> = ({
  onSearchChange,
  onMenuClick,
  isAuthenticated = false,
  userName = '사용자',
  userAvatar,
  notificationCount = 0
}) => {
  // 상태 관리
  const [searchValue, setSearchValue] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // 검색 입력 처리
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchValue(value)
    onSearchChange?.(value)
  }

  // 검색 실행 (엔터 키 또는 검색 버튼 클릭)
  const handleSearchSubmit = () => {
    if (searchValue.trim()) {
      onMenuClick?.(`search:${searchValue}`)
    }
  }

  // 엔터 키 처리
  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchSubmit()
    }
  }

  // 사용자 드롭다운 메뉴 아이템들
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '프로필',
      onClick: () => onMenuClick?.('profile')
    },
    {
      key: 'wishlist',
      icon: <HeartOutlined />,
      label: '위시리스트',
      onClick: () => onMenuClick?.('wishlist')
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '설정',
      onClick: () => onMenuClick?.('settings')
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '로그아웃',
      onClick: () => onMenuClick?.('logout'),
      danger: true
    }
  ]

  // 메인 네비게이션 메뉴 (데스크톱용)
  const mainMenuItems = [
    { key: 'home', label: '홈', href: '/' },
    { key: 'ico-list', label: 'ICO 목록', href: '/icos' },
    { key: 'trending', label: '트렌딩', href: '/trending' },
    { key: 'about', label: '소개', href: '/about' }
  ]

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        {/* 좌측: 로고 및 메인 메뉴 */}
        <div style={leftSectionStyle}>
          {/* 로고 */}
          <div 
            style={logoStyle}
            onClick={() => onMenuClick?.('home')}
          >
            <h1 style={logoTextStyle}>ICOCOM</h1>
            <span style={logoSubtitleStyle}>ICO 종합 정보 플랫폼</span>
          </div>

          {/* 데스크톱 메뉴 */}
          <nav style={desktopMenuStyle} className="desktop-menu">
            {mainMenuItems.map(item => (
              <button
                key={item.key}
                style={menuItemStyle}
                onClick={() => onMenuClick?.(item.key)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#1a365d'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#4a5568'
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* 중앙: 검색 바 (데스크톱에서만 표시) */}
        <div style={searchSectionStyle} className="search-section">
          <Input
            placeholder="ICO 프로젝트, 토큰 검색..."
            value={searchValue}
            onChange={handleSearchChange}
            onKeyPress={handleSearchKeyPress}
            suffix={
              <SearchOutlined 
                onClick={handleSearchSubmit}
                style={{ cursor: 'pointer', color: '#6b7280' }}
              />
            }
            style={searchInputStyle}
            size="middle"
          />
        </div>

        {/* 우측: 사용자 영역 */}
        <div style={rightSectionStyle}>
          {isAuthenticated ? (
            // 로그인된 사용자
            <>
              {/* 알림 버튼 */}
              <Badge count={notificationCount} size="small">
                <Button
                  type="text"
                  icon={<BellOutlined />}
                  onClick={() => onMenuClick?.('notifications')}
                  style={iconButtonStyle}
                />
              </Badge>

              {/* 사용자 프로필 드롭다운 */}
              <Dropdown
                menu={{ items: userMenuItems }}
                placement="bottomRight"
                trigger={['click']}
                arrow={{ pointAtCenter: true }}
              >
                <div style={userProfileStyle}>
                  <Avatar 
                    src={userAvatar} 
                    icon={<UserOutlined />}
                    size="default"
                  />
                  <span style={userNameStyle}>{userName}</span>
                </div>
              </Dropdown>
            </>
          ) : (
            // 비로그인 사용자
            <div style={authButtonsStyle}>
              <Button 
                type="text" 
                onClick={() => onMenuClick?.('login')}
                style={loginButtonStyle}
              >
                로그인
              </Button>
              <Button 
                type="primary" 
                onClick={() => onMenuClick?.('signup')}
                style={signupButtonStyle}
              >
                회원가입
              </Button>
            </div>
          )}

          {/* 모바일 메뉴 버튼 */}
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={mobileMenuButtonStyle}
            className="mobile-menu-button"
          />
        </div>
      </div>

      {/* 모바일 메뉴 (확장시에만 표시) */}
      {mobileMenuOpen && (
        <div style={mobileMenuStyle}>
          {/* 모바일 검색 */}
          <div style={mobileSearchStyle}>
            <Input
              placeholder="ICO 프로젝트, 토큰 검색..."
              value={searchValue}
              onChange={handleSearchChange}
              onKeyPress={handleSearchKeyPress}
              suffix={<SearchOutlined onClick={handleSearchSubmit} />}
            />
          </div>

          {/* 모바일 메뉴 아이템들 */}
          {mainMenuItems.map(item => (
            <button
              key={item.key}
              style={mobileMenuItemStyle}
              onClick={() => {
                onMenuClick?.(item.key)
                setMobileMenuOpen(false)
              }}
            >
              {item.label}
            </button>
          ))}

          {/* 모바일 인증 버튼들 (비로그인시) */}
          {!isAuthenticated && (
            <div style={mobileAuthStyle}>
              <Button 
                block 
                onClick={() => {
                  onMenuClick?.('login')
                  setMobileMenuOpen(false)
                }}
                style={{ marginBottom: '8px' }}
              >
                로그인
              </Button>
              <Button 
                type="primary" 
                block 
                onClick={() => {
                  onMenuClick?.('signup')
                  setMobileMenuOpen(false)
                }}
              >
                회원가입
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

// 스타일 정의
const headerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  borderBottom: '1px solid #e5e7eb',
  position: 'sticky',
  top: 0,
  zIndex: 1000,
  width: '100%'
}

const containerStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '64px'
}

const leftSectionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flex: '0 0 auto'
}

const logoStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  marginRight: '2rem'
}

const logoTextStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#1a365d',
  margin: 0,
  marginRight: '0.5rem'
}

const logoSubtitleStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: '#6b7280',
  whiteSpace: 'nowrap'
}

const desktopMenuStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
}

const menuItemStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#4a5568',
  fontSize: '0.9rem',
  fontWeight: '500',
  cursor: 'pointer',
  padding: '0.5rem 0',
  transition: 'color 0.2s ease'
}

const searchSectionStyle: React.CSSProperties = {
  flex: '1 1 auto',
  maxWidth: '400px',
  margin: '0 2rem'
}

const searchInputStyle: React.CSSProperties = {
  borderRadius: '8px'
}

const rightSectionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  flex: '0 0 auto'
}

const iconButtonStyle: React.CSSProperties = {
  color: '#6b7280'
}

const userProfileStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  cursor: 'pointer',
  padding: '0.5rem',
  borderRadius: '8px',
  transition: 'background-color 0.2s ease'
}

const userNameStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: '500',
  color: '#374151'
}

const authButtonsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '0.5rem'
}

const loginButtonStyle: React.CSSProperties = {
  color: '#4a5568'
}

const signupButtonStyle: React.CSSProperties = {
  backgroundColor: '#1a365d',
  borderColor: '#1a365d'
}

const mobileMenuButtonStyle: React.CSSProperties = {
  display: 'none'
}

const mobileMenuStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderTop: '1px solid #e5e7eb',
  padding: '1rem',
  display: 'block'
}

const mobileSearchStyle: React.CSSProperties = {
  marginBottom: '1rem'
}

const mobileMenuItemStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '0.75rem 0',
  border: 'none',
  background: 'none',
  textAlign: 'left',
  fontSize: '1rem',
  color: '#4a5568',
  borderBottom: '1px solid #f3f4f6',
  cursor: 'pointer'
}

const mobileAuthStyle: React.CSSProperties = {
  marginTop: '1rem',
  paddingTop: '1rem',
  borderTop: '1px solid #e5e7eb'
}

// 반응형 스타일을 위한 CSS 추가
const responsiveStyles = `
@media (max-width: 768px) {
  .mobile-menu-button {
    display: block !important;
  }
  
  .desktop-menu {
    display: none !important;
  }
  
  .search-section {
    display: none !important;
  }
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const existingStyle = document.getElementById('header-responsive-styles')
  if (!existingStyle) {
    const styleElement = document.createElement('style')
    styleElement.id = 'header-responsive-styles'
    styleElement.innerHTML = responsiveStyles
    document.head.appendChild(styleElement)
  }
}

export default Header
