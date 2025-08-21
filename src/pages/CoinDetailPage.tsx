/**
 * CoinDetailPage 컴포넌트
 * 개별 코인 상세 페이지
 */

import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Spin, Result, Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import CoinHeader from '../components/coin/CoinHeader'
import CoinNavigation from '../components/coin/CoinNavigation'
import CoinOverview from '../components/coin/CoinOverview'
import type { CoinDetail, CoinDetailTab } from '../types/coin'
import { getCoinDetail } from '../data/mockCoinData'

const CoinDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [coin, setCoin] = useState<CoinDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<CoinDetailTab>('overview')

  // 코인 데이터 로드
  useEffect(() => {
    const loadCoinData = async () => {
      setLoading(true)
      try {
        if (id) {
          const coinData = getCoinDetail(id)
          setCoin(coinData)
        }
      } catch (error) {
        console.error('Error loading coin data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCoinData()
  }, [id])

  // 탭 변경 핸들러
  const handleTabChange = (key: string) => {
    setActiveTab(key as CoinDetailTab)
  }

  // 검색 클릭 핸들러
  const handleSearchClick = () => {
    console.log('검색 버튼 클릭')
    // TODO: 검색 기능 구현
  }

  // 메뉴 클릭 핸들러
  const handleMenuClick = () => {
    console.log('메뉴 버튼 클릭')
    // TODO: 메뉴 기능 구현
  }

  // 뒤로가기 핸들러
  const handleBackClick = () => {
    navigate(-1)
  }

  // 로딩 중
  if (loading) {
    return (
      <div style={loadingContainerStyle}>
        <Spin size="large" />
        <p style={loadingTextStyle}>코인 정보를 불러오는 중...</p>
      </div>
    )
  }

  // 코인을 찾을 수 없는 경우
  if (!coin) {
    return (
      <div style={errorContainerStyle}>
        <Result
          status="404"
          title="코인을 찾을 수 없습니다"
          subTitle={`ID: ${id}인 코인을 찾을 수 없습니다.`}
          extra={
            <Button type="primary" onClick={handleBackClick}>
              뒤로 가기
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      {/* 뒤로가기 버튼 */}
      <div style={backButtonContainerStyle}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBackClick}
          style={backButtonStyle}
        >
          뒤로 가기
        </Button>
      </div>

      {/* 코인 헤더 */}
      <CoinHeader
        marketCap={coin.market_cap}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
      />

      {/* 탭 네비게이션 */}
      <CoinNavigation
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      {/* 탭 컨텐츠 */}
      <div style={contentStyle}>
        {activeTab === 'overview' && (
          <CoinOverview coin={coin} />
        )}
        {activeTab === 'market' && (
          <div style={placeholderStyle}>
            <h3>시장 정보</h3>
            <p>시장 정보 탭 - 개발 예정</p>
          </div>
        )}
        {activeTab === 'news' && (
          <div style={placeholderStyle}>
            <h3>뉴스</h3>
            <p>뉴스 탭 - 개발 예정</p>
          </div>
        )}
        {activeTab === 'community' && (
          <div style={placeholderStyle}>
            <h3>커뮤니티</h3>
            <p>커뮤니티 탭 - 개발 예정</p>
          </div>
        )}
        {activeTab === 'yield' && (
          <div style={placeholderStyle}>
            <h3>이자농사</h3>
            <p>이자농사 탭 - 개발 예정</p>
          </div>
        )}
      </div>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#f8fafc'
}

const backButtonContainerStyle: React.CSSProperties = {
  padding: '12px 16px',
  backgroundColor: 'white',
  borderBottom: '1px solid #e5e7eb'
}

const backButtonStyle: React.CSSProperties = {
  color: '#6b7280',
  padding: '4px 8px'
}

const contentStyle: React.CSSProperties = {
  flex: 1
}

const loadingContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  backgroundColor: '#f8fafc'
}

const loadingTextStyle: React.CSSProperties = {
  marginTop: '16px',
  color: '#6b7280',
  fontSize: '16px'
}

const errorContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  backgroundColor: '#f8fafc'
}

const placeholderStyle: React.CSSProperties = {
  padding: '40px 20px',
  textAlign: 'center',
  color: '#6b7280'
}

export default CoinDetailPage
