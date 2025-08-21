/**
 * SearchPage 컴포넌트
 * 검색 결과를 표시하는 페이지
 */

import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card, Typography, Input, Empty, Spin, Tag, Space, Button } from 'antd'
import { 
  SearchOutlined, 
  FilterOutlined,
  ReloadOutlined,
  FireOutlined,
  TrophyOutlined
} from '@ant-design/icons'
import ICOList from '../components/ico/ICOList'
import type { ICOListItem } from '../types/ico'
import { searchICOData } from '../data/mockICOData'

const { Title, Text } = Typography
const { Search } = Input

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<ICOListItem[]>([])
  const [loading, setLoading] = useState(false)
  const [searchHistory, setSearchHistory] = useState<string[]>([])

  // URL에서 검색어 가져오기
  useEffect(() => {
    const query = searchParams.get('q') || ''
    setSearchQuery(query)
    if (query) {
      performSearch(query)
    }
  }, [searchParams])

  // 검색 실행
  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setLoading(true)
    try {
      // 실제로는 API 호출이 들어갈 자리
      const results = searchICOData(query)
      setSearchResults(results)
      
      // 검색 히스토리에 추가
      if (!searchHistory.includes(query)) {
        setSearchHistory(prev => [query, ...prev.slice(0, 9)]) // 최대 10개
      }
    } catch (error) {
      console.error('Search error:', error)
      setSearchResults([])
    } finally {
      setLoading(false)
    }
  }

  // 검색 제출
  const handleSearch = (value: string) => {
    const trimmedValue = value.trim()
    if (trimmedValue && trimmedValue.length >= 2) {
      setSearchParams({ q: trimmedValue })
    } else if (trimmedValue.length === 1) {
      // 1글자 검색어에 대한 안내
      console.log('검색어는 2글자 이상 입력해주세요')
    }
  }

  // 검색 히스토리 클릭
  const handleHistoryClick = (query: string) => {
    setSearchParams({ q: query })
  }

  // 검색 히스토리 삭제
  const handleHistoryDelete = (queryToDelete: string) => {
    setSearchHistory(prev => prev.filter(q => q !== queryToDelete))
  }

  // 검색 히스토리 전체 삭제
  const handleClearHistory = () => {
    setSearchHistory([])
  }

  return (
    <div style={containerStyle}>
      {/* 검색 헤더 */}
      <Card style={searchHeaderStyle}>
        <div style={searchHeaderContentStyle}>
          <Title level={2} style={titleStyle}>
            <SearchOutlined style={{ marginRight: '12px', color: '#1a365d' }} />
            검색 결과
          </Title>
          
          {/* 검색바 */}
          <div style={searchBarContainerStyle}>
            <Search
              placeholder="ICO 프로젝트, 토큰명, 심볼로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onSearch={handleSearch}
              size="large"
              style={searchBarStyle}
              enterButton={
                <Button type="primary" icon={<SearchOutlined />} size="large">
                  검색
                </Button>
              }
            />
          </div>

          {/* 검색 히스토리 */}
          {searchHistory.length > 0 && (
            <div style={historyContainerStyle}>
              <div style={historyHeaderStyle}>
                <Text strong>최근 검색어</Text>
                <Button 
                  type="text" 
                  size="small" 
                  onClick={handleClearHistory}
                  style={clearHistoryButtonStyle}
                >
                  전체 삭제
                </Button>
              </div>
              <div style={historyTagsStyle}>
                {searchHistory.map((query, index) => (
                  <Tag
                    key={index}
                    closable
                    onClick={() => handleHistoryClick(query)}
                    onClose={(e) => {
                      e.stopPropagation()
                      handleHistoryDelete(query)
                    }}
                    style={historyTagStyle}
                  >
                    {query}
                  </Tag>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 검색 결과 */}
      <div style={resultsContainerStyle}>
        {loading ? (
          <div style={loadingContainerStyle}>
            <Spin size="large" />
            <Text style={loadingTextStyle}>검색 중...</Text>
          </div>
        ) : searchQuery ? (
          <>
            {/* 결과 통계 */}
            <div style={statsContainerStyle}>
              <Space size="large">
                <div style={statItemStyle}>
                  <Text style={statLabelStyle}>검색어</Text>
                  <Text strong style={statValueStyle}>"{searchQuery}"</Text>
                </div>
                <div style={statItemStyle}>
                  <Text style={statLabelStyle}>검색 결과</Text>
                  <Text strong style={statValueStyle}>
                    {searchResults.length}개
                  </Text>
                </div>
                <div style={statItemStyle}>
                  <Text style={statLabelStyle}>검색 시간</Text>
                  <Text style={statValueStyle}>
                    {new Date().toLocaleTimeString('ko-KR')}
                  </Text>
                </div>
              </Space>
            </div>

            {/* 결과 목록 */}
            {searchResults.length > 0 ? (
              <ICOList
                projects={searchResults}
                showFilters={false}
                showSearch={false}
                showSort={true}
                pageSize={20}
                layout="grid"
                onProjectClick={(project) => {
                  console.log('프로젝트 클릭:', project)
                  // 코인 상세 페이지로 이동
                  window.location.href = `/coin/${project.id}`
                }}
              />
            ) : (
              <Empty
                description={
                  <div style={emptyDescriptionStyle}>
                    <Text style={emptyTitleStyle}>
                      "{searchQuery}"에 대한 검색 결과가 없습니다
                    </Text>
                    <Text style={emptySubtitleStyle}>
                      다른 키워드로 검색해보세요
                    </Text>
                    <div style={suggestionContainerStyle}>
                      <Text strong style={suggestionTitleStyle}>
                        검색 팁:
                      </Text>
                      <ul style={suggestionListStyle}>
                        <li>프로젝트명의 일부만 입력해보세요</li>
                        <li>토큰 심볼로 검색해보세요 (예: BTC, ETH)</li>
                        <li>카테고리명으로 검색해보세요 (예: DeFi, NFT)</li>
                      </ul>
                    </div>
                  </div>
                }
                style={emptyStyle}
              />
            )}
          </>
        ) : (
          /* 검색어가 없을 때 */
          <div style={welcomeContainerStyle}>
            <Card style={welcomeCardStyle}>
              <div style={welcomeContentStyle}>
                <SearchOutlined style={welcomeIconStyle} />
                <Title level={3} style={welcomeTitleStyle}>
                  ICO 프로젝트 검색
                </Title>
                <Text style={welcomeTextStyle}>
                  프로젝트명, 토큰 심볼, 카테고리 등으로 검색해보세요
                </Text>
                
                {/* 인기 검색어 */}
                <div style={popularSearchesStyle}>
                  <Text strong style={popularTitleStyle}>
                    인기 검색어:
                  </Text>
                  <div style={popularTagsStyle}>
                    {['DeFi', 'NFT', 'Gaming', 'Bitcoin', 'Ethereum', 'AI'].map((term) => (
                      <Tag
                        key={term}
                        onClick={() => handleSearch(term)}
                        style={popularTagStyle}
                      >
                        {term}
                      </Tag>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

// 스타일 정의
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#f8fafc',
  padding: '20px'
}

const searchHeaderStyle: React.CSSProperties = {
  marginBottom: '24px',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
}

const searchHeaderContentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px'
}

const titleStyle: React.CSSProperties = {
  margin: 0,
  color: '#1f2937'
}

const searchBarContainerStyle: React.CSSProperties = {
  maxWidth: '600px'
}

const searchBarStyle: React.CSSProperties = {
  borderRadius: '8px'
}

const historyContainerStyle: React.CSSProperties = {
  borderTop: '1px solid #e5e7eb',
  paddingTop: '16px'
}

const historyHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '12px'
}

const clearHistoryButtonStyle: React.CSSProperties = {
  color: '#6b7280',
  fontSize: '12px'
}

const historyTagsStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px'
}

const historyTagStyle: React.CSSProperties = {
  cursor: 'pointer',
  backgroundColor: '#f3f4f6',
  border: '1px solid #d1d5db',
  borderRadius: '6px',
  padding: '4px 8px'
}

const resultsContainerStyle: React.CSSProperties = {
  minHeight: '400px'
}

const loadingContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px 20px'
}

const loadingTextStyle: React.CSSProperties = {
  marginTop: '16px',
  color: '#6b7280'
}

const statsContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '16px 20px',
  borderRadius: '8px',
  marginBottom: '20px',
  border: '1px solid #e5e7eb'
}

const statItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
}

const statLabelStyle: React.CSSProperties = {
  fontSize: '12px',
  color: '#6b7280',
  marginBottom: '4px'
}

const statValueStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#1f2937'
}

const emptyStyle: React.CSSProperties = {
  padding: '60px 20px',
  backgroundColor: 'white',
  borderRadius: '12px',
  border: '1px solid #e5e7eb'
}

const emptyDescriptionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px'
}

const emptyTitleStyle: React.CSSProperties = {
  fontSize: '18px',
  color: '#1f2937'
}

const emptySubtitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#6b7280'
}

const suggestionContainerStyle: React.CSSProperties = {
  marginTop: '20px',
  textAlign: 'left',
  maxWidth: '400px'
}

const suggestionTitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#374151',
  marginBottom: '8px'
}

const suggestionListStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: '20px',
  color: '#6b7280',
  fontSize: '13px',
  lineHeight: '1.6'
}

const welcomeContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '400px'
}

const welcomeCardStyle: React.CSSProperties = {
  maxWidth: '500px',
  width: '100%',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
}

const welcomeContentStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '20px'
}

const welcomeIconStyle: React.CSSProperties = {
  fontSize: '48px',
  color: '#1a365d',
  marginBottom: '16px'
}

const welcomeTitleStyle: React.CSSProperties = {
  margin: '0 0 12px 0',
  color: '#1f2937'
}

const welcomeTextStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#6b7280',
  marginBottom: '24px'
}

const popularSearchesStyle: React.CSSProperties = {
  marginTop: '24px'
}

const popularTitleStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#374151',
  marginBottom: '12px',
  display: 'block'
}

const popularTagsStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  justifyContent: 'center'
}

const popularTagStyle: React.CSSProperties = {
  cursor: 'pointer',
  backgroundColor: '#1a365d',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  padding: '6px 12px',
  fontSize: '13px'
}

export default SearchPage
