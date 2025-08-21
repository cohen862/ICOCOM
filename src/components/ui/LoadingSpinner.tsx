/**
 * LoadingSpinner 컴포넌트
 * 데이터 로딩 중에 표시되는 스피너 컴포넌트
 * 다양한 크기와 스타일 옵션 제공
 */

import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

// 타입 정의
interface LoadingSpinnerProps {
  size?: 'small' | 'default' | 'large'
  text?: string
  fullScreen?: boolean
  overlay?: boolean
  tip?: string
  spinning?: boolean
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

/**
 * LoadingSpinner 컴포넌트
 * Ant Design의 Spin 컴포넌트를 기반으로 한 커스텀 로딩 스피너
 */
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'default',
  text,
  fullScreen = false,
  overlay = false,
  tip,
  spinning = true,
  children,
  className = '',
  style
}) => {

  // 커스텀 스피너 아이콘
  const customIcon = (
    <LoadingOutlined 
      style={{ 
        fontSize: getSizeValue(size),
        color: '#1a365d'
      }} 
      spin 
    />
  )

  // 풀스크린 모드
  if (fullScreen) {
    return (
      <div style={fullScreenStyle} className={className}>
        <div style={fullScreenContentStyle}>
          <Spin 
            indicator={customIcon} 
            size={size}
            tip={text || tip}
          />
          {text && (
            <p style={fullScreenTextStyle}>{text}</p>
          )}
        </div>
      </div>
    )
  }

  // 오버레이 모드 (children이 있는 경우)
  if (children) {
    return (
      <Spin
        spinning={spinning}
        indicator={customIcon}
        tip={tip}
        size={size}
        style={style}
        className={className}
      >
        <div style={overlay ? overlayContentStyle : undefined}>
          {children}
        </div>
      </Spin>
    )
  }

  // 기본 스피너 모드
  return (
    <div 
      style={{
        textAlign: 'center',
        padding: '2rem',
        ...style
      }}
      className={className}
    >
      <Spin 
        indicator={customIcon} 
        size={size}
        tip={tip}
      />
      {text && (
        <p style={textStyle}>{text}</p>
      )}
    </div>
  )
}

// 크기에 따른 아이콘 사이즈 값 반환
const getSizeValue = (size: 'small' | 'default' | 'large'): number => {
  switch (size) {
    case 'small':
      return 16
    case 'large':
      return 32
    case 'default':
    default:
      return 24
  }
}

// 스타일 정의
const fullScreenStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999
}

const fullScreenContentStyle: React.CSSProperties = {
  textAlign: 'center'
}

const fullScreenTextStyle: React.CSSProperties = {
  marginTop: '1rem',
  color: '#4a5568',
  fontSize: '1rem'
}

const overlayContentStyle: React.CSSProperties = {
  minHeight: '200px'
}

const textStyle: React.CSSProperties = {
  marginTop: '1rem',
  color: '#6b7280',
  fontSize: '0.9rem'
}

// 편의를 위한 사전 정의된 로딩 컴포넌트들
export const PageLoading: React.FC<{ text?: string }> = ({ text = '페이지를 불러오는 중...' }) => (
  <LoadingSpinner 
    fullScreen 
    text={text}
    size="large" 
  />
)

export const TableLoading: React.FC<{ text?: string }> = ({ text = '데이터를 불러오는 중...' }) => (
  <LoadingSpinner 
    text={text}
    size="default"
    style={{ padding: '3rem' }}
  />
)

export const CardLoading: React.FC<{ text?: string }> = ({ text }) => (
  <LoadingSpinner 
    tip={text}
    size="small"
    style={{ padding: '1.5rem' }}
  />
)

export const InlineLoading: React.FC<{ text?: string }> = ({ text }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
    <Spin 
      indicator={<LoadingOutlined style={{ fontSize: 14, color: '#1a365d' }} spin />} 
      size="small" 
    />
    {text && <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{text}</span>}
  </span>
)

// 버튼에서 사용할 수 있는 로딩 스피너
export const ButtonLoading: React.FC = () => (
  <LoadingOutlined style={{ fontSize: 16 }} spin />
)

export default LoadingSpinner
