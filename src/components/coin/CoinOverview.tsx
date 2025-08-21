/**
 * CoinOverview 컴포넌트
 * 코인 상세 페이지의 Overview 탭
 */

import React from 'react'
import { Card, Typography, Space, Avatar, Progress, Button, Row, Col } from 'antd'
import { 
  CaretUpOutlined, 
  CaretDownOutlined,
  WarningOutlined,
  CopyOutlined,
  SafetyCertificateOutlined,
  LinkOutlined
} from '@ant-design/icons'
import type { CoinDetail } from '../../types/coin'
import { formatCurrency, formatPercentage } from '../../utils/formatters'

const { Title, Text } = Typography

interface CoinOverviewProps {
  coin: CoinDetail
  className?: string
}

const CoinOverview: React.FC<CoinOverviewProps> = ({
  coin,
  className = ''
}) => {
  const isPricePositive = coin.price_change_percentage_24h > 0
  const isPriceNegative = coin.price_change_percentage_24h < 0

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleExternalLink = (url: string) => {
    window.open(url, '_blank')
  }

  return (
    <div className={className} style={containerStyle}>
      {/* 코인 기본 정보 */}
      <Card style={basicInfoCardStyle}>
        <div style={coinInfoStyle}>
          <Avatar 
            src={coin.logo_url} 
            size={48}
            style={logoStyle}
          />
          <div style={coinDetailsStyle}>
            <Title level={3} style={coinNameStyle}>
              {coin.name}
            </Title>
            <Space size="small">
              <Text style={symbolStyle}>{coin.symbol}</Text>
              <Text style={rankStyle}>#{coin.rank}</Text>
              <span style={emojiStyle}>😘</span>
            </Space>
          </div>
        </div>

        {/* 현재 가격 */}
        <div style={priceSectionStyle}>
          <Title level={2} style={priceStyle}>
            {formatCurrency(coin.current_price, 'KRW')}
          </Title>
          <Space size="small">
            {isPricePositive ? (
              <CaretUpOutlined style={{ color: '#10b981' }} />
            ) : isPriceNegative ? (
              <CaretDownOutlined style={{ color: '#ef4444' }} />
            ) : null}
            <Text style={{
              color: isPricePositive ? '#10b981' : isPriceNegative ? '#ef4444' : '#6b7280',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              {formatPercentage(coin.price_change_percentage_24h, { showSign: true })} (1일)
            </Text>
          </Space>
        </div>

        {/* 위험 경고 */}
        <Button
          type="primary"
          icon={<WarningOutlined />}
          style={riskButtonStyle}
          onClick={() => console.log('위험 정보 보기')}
        >
          이 프로젝트가 위험한이유는 무엇입니까?
        </Button>
      </Card>

      {/* 공급량 정보 */}
      <Row gutter={[16, 16]} style={supplyRowStyle}>
        <Col xs={24} sm={12}>
          <Card style={supplyCardStyle}>
            <Text style={supplyLabelStyle}>총 공급량</Text>
            <Title level={4} style={supplyValueStyle}>
              {coin.total_supply.toLocaleString()} {coin.symbol}
            </Title>
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card style={supplyCardStyle}>
            <Text style={supplyLabelStyle}>최대 공급량</Text>
            <Title level={4} style={supplyValueStyle}>
              {coin.max_supply.toLocaleString()} {coin.symbol}
            </Title>
          </Card>
        </Col>
      </Row>

      {/* 유통량 정보 */}
      <Card style={circulatingCardStyle}>
        <div style={circulatingHeaderStyle}>
          <Text style={circulatingLabelStyle}>자체 보고한 유통량</Text>
          <Space size="small">
            <SafetyCertificateOutlined style={{ color: '#3b82f6' }} />
            <WarningOutlined style={{ color: '#f59e0b' }} />
          </Space>
        </div>
        <Title level={4} style={circulatingValueStyle}>
          {coin.circulating_supply.toLocaleString()} {coin.symbol}
        </Title>
      </Card>

      {/* 프로필 점수 */}
      <Card style={profileCardStyle}>
        <div style={profileHeaderStyle}>
          <Text style={profileLabelStyle}>프로필 점수</Text>
          <Text style={profileScoreStyle}>{coin.profile_score}%</Text>
        </div>
        <Progress 
          percent={coin.profile_score} 
          strokeColor="#f59e0b"
          showInfo={false}
          style={progressStyle}
        />
      </Card>

      {/* 링크 정보 */}
      <Card style={linksCardStyle}>
        <Title level={4} style={linksTitleStyle}>프로젝트 링크</Title>
        
        {/* 웹사이트 */}
        {coin.website_url && (
          <div style={linkItemStyle}>
            <div style={linkInfoStyle}>
              <Text style={linkLabelStyle}>웹사이트</Text>
                             <Button
                 type="link"
                 icon={<LinkOutlined />}
                 onClick={() => handleExternalLink(coin.website_url!)}
                 style={linkButtonStyle}
               >
                 Website
               </Button>
            </div>
          </div>
        )}

        {/* 소셜 미디어 */}
        <div style={linkItemStyle}>
          <Text style={linkLabelStyle}>소셜 미디어</Text>
          <Space size="small">
            {coin.social_media.twitter && (
              <Button
                type="text"
                icon={<span style={{ color: '#1da1f2' }}>𝕏</span>}
                onClick={() => handleExternalLink(coin.social_media.twitter!)}
                style={socialButtonStyle}
              />
            )}
            {coin.social_media.telegram && (
              <Button
                type="text"
                icon={<span style={{ color: '#0088cc' }}>✈</span>}
                onClick={() => handleExternalLink(coin.social_media.telegram!)}
                style={socialButtonStyle}
              />
            )}
          </Space>
        </div>

        {/* 계약 정보 */}
        <div style={linkItemStyle}>
          <div style={linkInfoStyle}>
            <Text style={linkLabelStyle}>계약</Text>
            <Space size="small">
              <Text style={contractAddressStyle}>
                {coin.contract.address.slice(0, 6)}...{coin.contract.address.slice(-6)}
              </Text>
              <Button
                type="text"
                icon={<CopyOutlined />}
                onClick={() => handleCopy(coin.contract.address)}
                style={copyButtonStyle}
              />
              {coin.contract.verified && (
                <SafetyCertificateOutlined style={{ color: '#3b82f6' }} />
              )}
            </Space>
          </div>
        </div>

        {/* 익스플로러 */}
        {coin.explorer_url && (
          <div style={linkItemStyle}>
            <div style={linkInfoStyle}>
              <Text style={linkLabelStyle}>익스플로러</Text>
                             <Button
                 type="link"
                 icon={<LinkOutlined />}
                 onClick={() => handleExternalLink(coin.explorer_url!)}
                 style={linkButtonStyle}
               >
                 etherscan.io
               </Button>
            </div>
          </div>
        )}

        {/* UCID */}
        <div style={linkItemStyle}>
          <div style={linkInfoStyle}>
            <Text style={linkLabelStyle}>UCID</Text>
            <Space size="small">
              <Text style={ucidStyle}>{coin.ucid}</Text>
              <Button
                type="text"
                icon={<CopyOutlined />}
                onClick={() => handleCopy(coin.ucid)}
                style={copyButtonStyle}
              />
            </Space>
          </div>
        </div>
      </Card>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  padding: '16px',
  backgroundColor: '#f8fafc'
}

const basicInfoCardStyle: React.CSSProperties = {
  marginBottom: '16px',
  borderRadius: '12px'
}

const coinInfoStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '16px'
}

const logoStyle: React.CSSProperties = {
  border: '2px solid #e5e7eb'
}

const coinDetailsStyle: React.CSSProperties = {
  flex: 1
}

const coinNameStyle: React.CSSProperties = {
  margin: 0,
  marginBottom: '4px'
}

const symbolStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px'
}

const rankStyle: React.CSSProperties = {
  color: '#374151',
  fontSize: '14px',
  fontWeight: '600'
}

const emojiStyle: React.CSSProperties = {
  fontSize: '16px'
}

const priceSectionStyle: React.CSSProperties = {
  marginBottom: '16px'
}

const priceStyle: React.CSSProperties = {
  margin: 0,
  marginBottom: '8px'
}

const riskButtonStyle: React.CSSProperties = {
  backgroundColor: '#3b82f6',
  borderColor: '#3b82f6',
  borderRadius: '8px',
  width: '100%'
}

const supplyRowStyle: React.CSSProperties = {
  marginBottom: '16px'
}

const supplyCardStyle: React.CSSProperties = {
  borderRadius: '12px',
  textAlign: 'center'
}

const supplyLabelStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px',
  display: 'block',
  marginBottom: '8px'
}

const supplyValueStyle: React.CSSProperties = {
  margin: 0,
  color: '#374151'
}

const circulatingCardStyle: React.CSSProperties = {
  marginBottom: '16px',
  borderRadius: '12px'
}

const circulatingHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px'
}

const circulatingLabelStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px'
}

const circulatingValueStyle: React.CSSProperties = {
  margin: 0,
  color: '#374151'
}

const profileCardStyle: React.CSSProperties = {
  marginBottom: '16px',
  borderRadius: '12px'
}

const profileHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '12px'
}

const profileLabelStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px'
}

const profileScoreStyle: React.CSSProperties = {
  color: '#f59e0b',
  fontSize: '16px',
  fontWeight: '600'
}

const progressStyle: React.CSSProperties = {
  margin: 0
}

const linksCardStyle: React.CSSProperties = {
  borderRadius: '12px'
}

const linksTitleStyle: React.CSSProperties = {
  margin: 0,
  marginBottom: '16px',
  color: '#374151'
}

const linkItemStyle: React.CSSProperties = {
  marginBottom: '16px'
}

const linkInfoStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}

const linkLabelStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '14px'
}

const linkButtonStyle: React.CSSProperties = {
  padding: 0,
  height: 'auto',
  color: '#3b82f6'
}

const socialButtonStyle: React.CSSProperties = {
  padding: '4px 8px',
  height: 'auto'
}

const contractAddressStyle: React.CSSProperties = {
  color: '#374151',
  fontSize: '14px',
  fontFamily: 'monospace'
}

const copyButtonStyle: React.CSSProperties = {
  padding: '4px 8px',
  height: 'auto',
  color: '#6b7280'
}

const ucidStyle: React.CSSProperties = {
  color: '#374151',
  fontSize: '14px',
  fontWeight: '500'
}

export default CoinOverview
