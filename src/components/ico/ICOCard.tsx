/**
 * ICOCard 컴포넌트
 * 개별 ICO 프로젝트 정보를 카드 형태로 표시
 * 클릭 가능하며 상세 정보 페이지로 이동 기능 포함
 */

import React from 'react'
import { Card, Button, Tag, Badge } from 'antd'
import { useNavigate } from 'react-router-dom'
import { 
  CaretUpOutlined, 
  CaretDownOutlined,
  HeartOutlined,
  HeartFilled,
  EyeOutlined,
  ArrowRightOutlined
} from '@ant-design/icons'
import type { ICOListItem } from '../../types/ico'
import { formatCurrency, formatPriceChange } from '../../utils/formatters'
import { ICO_CATEGORY_LABELS, ICO_STATUS_LABELS, CATEGORY_COLORS, STATUS_COLORS } from '../../utils/constants'

// 타입 정의
interface ICOCardProps {
  project: ICOListItem
  onClick?: (project: ICOListItem) => void
  onWishlistToggle?: (projectId: string, isAdded: boolean) => void
  isInWishlist?: boolean
  showWishlist?: boolean
  size?: 'default' | 'compact'
  className?: string
}

/**
 * ICOCard 컴포넌트
 * ICO 프로젝트의 핵심 정보를 카드 형태로 표시
 */
const ICOCard: React.FC<ICOCardProps> = ({
  project,
  onClick,
  onWishlistToggle,
  isInWishlist = false,
  showWishlist = true,
  size = 'default',
  className = ''
}) => {

  const navigate = useNavigate()

  // 가격 변동 정보 계산
  const priceChangeInfo = formatPriceChange(project.change_percentage_24h)

  // 카드 클릭 핸들러
  const handleCardClick = () => {
    onClick?.(project)
    // 코인 상세 페이지로 이동
    navigate(`/coin/${project.id}`)
  }

  // 위시리스트 토글 핸들러
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation() // 카드 클릭 이벤트 방지
    onWishlistToggle?.(project.id, !isInWishlist)
  }

  // 상세보기 버튼 클릭 핸들러
  const handleViewDetail = (e: React.MouseEvent) => {
    e.stopPropagation()
    onClick?.(project)
    // 코인 상세 페이지로 이동
    navigate(`/coin/${project.id}`)
  }

  // 카드 스타일 계산
  const cardStyle: React.CSSProperties = {
    height: size === 'compact' ? '200px' : '280px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    overflow: 'hidden'
  }

  const hoverStyle: React.CSSProperties = {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
    borderColor: '#1a365d'
  }

  return (
    <Card
      className={className}
      style={cardStyle}
      onClick={handleCardClick}
      onMouseEnter={(e) => {
        Object.assign(e.currentTarget.style, hoverStyle)
      }}
      onMouseLeave={(e) => {
        Object.assign(e.currentTarget.style, cardStyle)
      }}
      bodyStyle={{ 
        padding: size === 'compact' ? '16px' : '20px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
      cover={
        <div style={headerStyle}>
          {/* 상태 및 트렌딩 배지 */}
          <div style={badgeContainerStyle}>
            <Tag 
              color={STATUS_COLORS[project.status]}
              style={{ fontSize: '0.75rem', fontWeight: '500' }}
            >
              {ICO_STATUS_LABELS[project.status]}
            </Tag>
            {project.is_trending && (
              <Badge 
                count="HOT" 
                style={{ 
                  backgroundColor: '#ff4757',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}
              />
            )}
          </div>

          {/* 위시리스트 버튼 */}
          {showWishlist && (
            <Button
              type="text"
              icon={isInWishlist ? <HeartFilled /> : <HeartOutlined />}
              onClick={handleWishlistToggle}
              style={{
                color: isInWishlist ? '#ef4444' : '#6b7280',
                fontSize: '1.1rem',
                padding: '4px'
              }}
            />
          )}
        </div>
      }
    >
      {/* 프로젝트 기본 정보 */}
      <div style={projectInfoStyle}>
        <div style={logoContainerStyle}>
          <img 
            src={project.logo_url} 
            alt={`${project.name} logo`}
            style={logoStyle}
            onError={(e) => {
              // 로컬 SVG 폴백 이미지로 대체
              e.currentTarget.src = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iOCIgZmlsbD0iIzFhMzY1ZCIvPgo8dGV4dCB4PSIyNCIgeT0iMjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj4${btoa(project.symbol[0])}</dGV4dD4KPC9zdmc+`
            }}
          />
          <div style={nameContainerStyle}>
            <h3 style={projectNameStyle}>{project.name}</h3>
            <span style={symbolStyle}>{project.symbol}</span>
          </div>
        </div>

        {/* 카테고리 태그 */}
        <Tag 
          color={CATEGORY_COLORS[project.category]}
          style={{ 
            fontSize: '0.75rem',
            borderRadius: '6px',
            margin: '8px 0'
          }}
        >
          {ICO_CATEGORY_LABELS[project.category]}
        </Tag>
      </div>

      {/* 가격 정보 */}
      <div style={priceInfoStyle}>
        <div style={priceRowStyle}>
          <span style={priceLabelStyle}>현재 가격</span>
          <span style={priceValueStyle}>
            {formatCurrency(project.price, 'USD')}
          </span>
        </div>

        <div style={priceChangeRowStyle}>
          <span style={changeIconStyle}>
            {priceChangeInfo.direction === 'up' ? (
              <CaretUpOutlined style={{ color: priceChangeInfo.color }} />
            ) : priceChangeInfo.direction === 'down' ? (
              <CaretDownOutlined style={{ color: priceChangeInfo.color }} />
            ) : null}
          </span>
          <span style={{ color: priceChangeInfo.color, fontWeight: '600' }}>
            {priceChangeInfo.formatted}
          </span>
        </div>
      </div>

      {/* 시가총액 정보 */}
      {size !== 'compact' && (
        <div style={marketCapStyle}>
          <span style={marketCapLabelStyle}>시가총액</span>
          <span style={marketCapValueStyle}>
            {formatCurrency(project.market_cap, 'USD', { compact: true })}
          </span>
        </div>
      )}

      {/* 액션 버튼 */}
      <div style={actionContainerStyle}>
        <Button
          type="primary"
          icon={<EyeOutlined />}
          onClick={handleViewDetail}
          style={viewButtonStyle}
          size={size === 'compact' ? 'small' : 'middle'}
        >
          상세보기
          <ArrowRightOutlined style={{ marginLeft: '4px' }} />
        </Button>
      </div>
    </Card>
  )
}

// 스타일 정의
const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  padding: '12px 16px 0',
  marginBottom: '12px'
}

const badgeContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
}

const projectInfoStyle: React.CSSProperties = {
  flex: '1 0 auto',
  marginBottom: '16px'
}

const logoContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '8px'
}

const logoStyle: React.CSSProperties = {
  width: '48px',
  height: '48px',
  borderRadius: '8px',
  objectFit: 'contain',
  border: '1px solid #e5e7eb'
}

const nameContainerStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 0
}

const projectNameStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: '600',
  color: '#1f2937',
  margin: 0,
  marginBottom: '2px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis'
}

const symbolStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#6b7280',
  fontWeight: '500'
}

const priceInfoStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 16px',
  backgroundColor: '#f8fafc',
  borderRadius: '8px',
  margin: '12px 0'
}

const priceRowStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
}

const priceLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: '#6b7280',
  fontWeight: '500'
}

const priceValueStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontWeight: '700',
  color: '#1f2937'
}

const priceChangeRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px'
}

const changeIconStyle: React.CSSProperties = {
  fontSize: '1rem'
}

const marketCapStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBottom: '12px',
  borderBottom: '1px solid #e5e7eb'
}

const marketCapLabelStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: '#6b7280'
}

const marketCapValueStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: '#374151'
}

const actionContainerStyle: React.CSSProperties = {
  marginTop: 'auto',
  paddingTop: '16px'
}

const viewButtonStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: '#1a365d',
  borderColor: '#1a365d',
  borderRadius: '8px',
  fontWeight: '500'
}

export default ICOCard
