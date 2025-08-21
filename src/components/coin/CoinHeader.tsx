/**
 * CoinHeader 컴포넌트
 * 코인 상세 페이지의 상단 헤더
 */

import React from 'react'
import { Typography, Space, Button } from 'antd'
import { 
  SearchOutlined, 
  MenuOutlined,
  CaretUpOutlined,
  CaretDownOutlined
} from '@ant-design/icons'
import { formatCurrency } from '../../utils/formatters'

const { Text } = Typography

interface CoinHeaderProps {
  marketCap: number
  marketCapChange?: number
  onSearchClick?: () => void
  onMenuClick?: () => void
  className?: string
}

const CoinHeader: React.FC<CoinHeaderProps> = ({
  marketCap,
  marketCapChange = 0,
  onSearchClick,
  onMenuClick,
  className = ''
}) => {
  const isPositive = marketCapChange > 0
  const isNegative = marketCapChange < 0

  return (
    <div className={className} style={headerStyle}>
      {/* 시가총액 정보 */}
      <div style={marketCapSectionStyle}>
        <Text style={marketCapLabelStyle}>시가총액:</Text>
        <Space size="small" style={marketCapValueStyle}>
          <Text style={marketCapTextStyle}>
            {formatCurrency(marketCap, 'KRW', { compact: true })}
          </Text>
          {marketCapChange !== 0 && (
            <>
              {isPositive ? (
                <CaretUpOutlined style={{ color: '#10b981', fontSize: '12px' }} />
              ) : (
                <CaretDownOutlined style={{ color: '#ef4444', fontSize: '12px' }} />
              )}
              <Text style={{
                color: isPositive ? '#10b981' : '#ef4444',
                fontSize: '12px'
              }}>
                {Math.abs(marketCapChange).toFixed(1)}
              </Text>
            </>
          )}
        </Space>
      </div>

      {/* 액션 버튼들 */}
      <Space size="small">
        <Button
          type="text"
          icon={<SearchOutlined />}
          onClick={onSearchClick}
          style={actionButtonStyle}
        />
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={onMenuClick}
          style={actionButtonStyle}
        />
      </Space>
    </div>
  )
}

// 스타일 정의
const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 16px',
  backgroundColor: '#1a365d',
  color: 'white',
  minHeight: '56px'
}

const marketCapSectionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
}

const marketCapLabelStyle: React.CSSProperties = {
  color: 'white',
  fontSize: '14px',
  fontWeight: '500'
}

const marketCapValueStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center'
}

const marketCapTextStyle: React.CSSProperties = {
  color: 'white',
  fontSize: '14px',
  fontWeight: '600'
}

const actionButtonStyle: React.CSSProperties = {
  color: 'white',
  border: 'none',
  padding: '4px 8px'
}

export default CoinHeader
