/**
 * 개별 코인 상세 정보 타입 정의
 */

// 코인 상세 정보
export interface CoinDetail {
  id: string
  name: string
  symbol: string
  rank: number
  logo_url: string
  current_price: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap: number
  total_supply: number
  max_supply: number
  circulating_supply: number
  profile_score: number
  risk_level: 'low' | 'medium' | 'high'
  website_url?: string
  social_media: {
    twitter?: string
    telegram?: string
    discord?: string
    reddit?: string
  }
  contract: {
    address: string
    network: 'ethereum' | 'bsc' | 'polygon' | 'arbitrum'
    verified: boolean
  }
  explorer_url?: string
  ucid: string
  created_at: Date
  updated_at: Date
}

// 탭 네비게이션 타입
export type CoinDetailTab = 'overview' | 'market' | 'news' | 'community' | 'yield'

// 위험도 정보
export interface RiskInfo {
  level: 'low' | 'medium' | 'high'
  reasons: string[]
  warnings: string[]
}

// 가격 차트 데이터
export interface PriceChartData {
  timestamp: number
  price: number
  volume: number
}

// 뉴스 아이템
export interface CoinNews {
  id: string
  title: string
  summary: string
  url: string
  source: string
  published_at: Date
  sentiment: 'positive' | 'negative' | 'neutral'
}

// 커뮤니티 정보
export interface CommunityInfo {
  twitter_followers: number
  telegram_members: number
  reddit_subscribers: number
  discord_members: number
  social_mentions: number
}

// 이자농사 정보
export interface YieldFarmingInfo {
  apy: number
  tvl: number
  staking_rewards: number
  farming_pools: Array<{
    name: string
    apy: number
    tvl: number
    rewards: string[]
  }>
}
