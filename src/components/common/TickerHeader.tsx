/**
 * TickerHeader 컴포넌트
 * 상단 전광판 형태의 헤더
 * 왼쪽에서 오른쪽으로 스크롤되는 텍스트 구현
 */

import React, { useEffect, useRef } from 'react'
import { Typography } from 'antd'
import { 
  QuestionCircleOutlined,
  GithubOutlined,
  SafetyCertificateOutlined,
  CaretUpOutlined,
  CalendarOutlined,
  BarChartOutlined
} from '@ant-design/icons'

const { Text } = Typography

// 타입 정의
interface TickerHeaderProps {
  className?: string
}

// 전광판 메시지들
const tickerMessages = [
  {
    icon: <QuestionCircleOutlined />,
    text: '백서란 무엇인가요?'
  },
  {
    icon: <GithubOutlined />,
    text: '깃허브에서의 활동이 왜 중요한가요?'
  },
  {
    icon: <SafetyCertificateOutlined />,
    text: '스마트계약 감사는 무엇인가요?'
  },
  {
    icon: <CaretUpOutlined />,
    text: '어떤 가상자산이 강세 모멘텀을 보이고 있나요?'
  },
  {
    icon: <CalendarOutlined />,
    text: '가상자산에 영향을 미칠 수 있는 예정된 이벤트는 무엇인가요?'
  },
  {
    icon: <BarChartOutlined />,
    text: '시장 분위기는'
  }
]

/**
 * TickerHeader 컴포넌트
 * 전광판 형태의 스크롤링 헤더
 */
const TickerHeader: React.FC<TickerHeaderProps> = ({ className = '' }) => {
  const tickerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ticker = tickerRef.current
    if (!ticker) return

    // 스크롤 애니메이션
    const scrollTicker = () => {
      if (ticker.scrollLeft >= ticker.scrollWidth - ticker.clientWidth) {
        ticker.scrollLeft = 0
      } else {
        ticker.scrollLeft += 1
      }
    }

    const interval = setInterval(scrollTicker, 50) // 50ms마다 1px씩 이동

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={className} style={headerContainerStyle}>
      {/* ICOCOM 로고 */}
      <div style={logoStyle}>
        <Text style={logoTextStyle}>ICOCOM</Text>
      </div>

      {/* 전광판 영역 */}
      <div style={tickerContainerStyle}>
        <div 
          ref={tickerRef}
          style={tickerStyle}
        >
          {tickerMessages.map((message, index) => (
            <div key={index} style={messageStyle}>
              <span style={iconStyle}>{message.icon}</span>
              <Text style={textStyle}>{message.text}</Text>
              {index < tickerMessages.length - 1 && (
                <span style={separatorStyle}>•</span>
              )}
            </div>
          ))}
          {/* 무한 스크롤을 위한 복제 */}
          {tickerMessages.map((message, index) => (
            <div key={`duplicate-${index}`} style={messageStyle}>
              <span style={iconStyle}>{message.icon}</span>
              <Text style={textStyle}>{message.text}</Text>
              {index < tickerMessages.length - 1 && (
                <span style={separatorStyle}>•</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 우측 아이콘들 */}
      <div style={actionIconsStyle}>
        <div style={iconButtonStyle}>
          <QuestionCircleOutlined style={{ fontSize: '16px', color: '#6b7280' }} />
        </div>
        <div style={iconButtonStyle}>
          <BarChartOutlined style={{ fontSize: '16px', color: '#6b7280' }} />
        </div>
        <div style={iconButtonStyle}>
          <SafetyCertificateOutlined style={{ fontSize: '16px', color: '#6b7280' }} />
        </div>
      </div>
    </div>
  )
}

// 스타일 정의
const headerContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  padding: '12px 24px',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  height: '60px',
  position: 'sticky',
  top: 0,
  zIndex: 1000
}

const logoStyle: React.CSSProperties = {
  flexShrink: 0,
  marginRight: '24px'
}

const logoTextStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#ef4444',
  margin: 0
}

const tickerContainerStyle: React.CSSProperties = {
  flex: 1,
  overflow: 'hidden',
  margin: '0 24px'
}

const tickerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  whiteSpace: 'nowrap',
  transition: 'scroll-left 0.1s linear'
}

const messageStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  marginRight: '32px',
  flexShrink: 0
}

const iconStyle: React.CSSProperties = {
  marginRight: '8px',
  color: '#6b7280',
  fontSize: '14px'
}

const textStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px',
  fontWeight: '500'
}

const separatorStyle: React.CSSProperties = {
  marginLeft: '16px',
  color: '#d1d5db',
  fontSize: '12px'
}

const actionIconsStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0
}

const iconButtonStyle: React.CSSProperties = {
  width: '32px',
  height: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease'
}

// 호버 효과를 위한 CSS 추가
const globalStyles = `
.ticker-header-icon:hover {
  background-color: rgba(0, 0, 0, 0.05) !important;
}
`

// 스타일 추가
if (typeof document !== 'undefined') {
  const existingStyle = document.getElementById('ticker-header-styles')
  if (!existingStyle) {
    const styleElement = document.createElement('style')
    styleElement.id = 'ticker-header-styles'
    styleElement.innerHTML = globalStyles
    document.head.appendChild(styleElement)
  }
}

export default TickerHeader
