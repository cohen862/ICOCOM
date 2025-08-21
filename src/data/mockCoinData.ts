/**
 * 개별 코인 상세 정보 모의 데이터
 */

import type { CoinDetail, RiskInfo, CoinNews, CommunityInfo, YieldFarmingInfo } from '../types/coin'

// ICO 데이터를 직접 정의 (순환 참조 방지)
const icoProjects = [
  {
    id: 'ico-001',
    name: 'DeFiNext Protocol',
    symbol: 'DFN',
    price: 0.85,
    change_24h: 0.08,
    change_percentage_24h: 12.5,
    market_cap: 42500000,
    total_supply: 100000000,
    circulating_supply: 50000000,
    rating: 4.5,
    website: 'https://definext.io',
    logo_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxYTM2NWQiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
    created_at: new Date('2024-01-01'),
    updated_at: new Date()
  },
  {
    id: 'ico-002',
    name: 'MetaWorld Gaming',
    symbol: 'MGT',
    price: 1.25,
    change_24h: -0.15,
    change_percentage_24h: -8.3,
    market_cap: 75000000,
    total_supply: 80000000,
    circulating_supply: 60000000,
    rating: 4.2,
    website: 'https://metaworldgaming.com',
    logo_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmNzkzMWEiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
    created_at: new Date('2024-01-01'),
    updated_at: new Date()
  },
  {
    id: 'ico-003',
    name: 'GreenChain Energy',
    symbol: 'GCE',
    price: 0.45,
    change_24h: 0.02,
    change_percentage_24h: 4.7,
    market_cap: 0,
    total_supply: 200000000,
    circulating_supply: 0,
    rating: 3.8,
    website: 'https://greenchain.energy',
    logo_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmM2JhMmYiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
    created_at: new Date('2024-01-01'),
    updated_at: new Date()
  }
]

// ICO 데이터를 CoinDetail 형태로 변환하는 함수
const convertICOToCoinDetail = (icoProject: any): CoinDetail => {
  return {
    id: icoProject.id,
    name: icoProject.name,
    symbol: icoProject.symbol,
    rank: Math.floor(Math.random() * 100) + 1, // 랜덤 랭킹
    logo_url: icoProject.logo_url,
    current_price: icoProject.price * 1300, // USD를 KRW로 변환 (대략적)
    price_change_24h: icoProject.change_24h * 1300,
    price_change_percentage_24h: icoProject.change_percentage_24h,
    market_cap: icoProject.market_cap * 1300,
    total_supply: icoProject.total_supply,
    max_supply: icoProject.total_supply,
    circulating_supply: icoProject.circulating_supply,
    profile_score: Math.floor(icoProject.rating * 20), // 5점 만점을 100점으로 변환
    risk_level: icoProject.rating > 4 ? 'low' : icoProject.rating > 3 ? 'medium' : 'high',
    website_url: icoProject.website,
    social_media: {
      twitter: `https://twitter.com/${icoProject.symbol.toLowerCase()}`,
      telegram: `https://t.me/${icoProject.symbol.toLowerCase()}`,
      discord: `https://discord.gg/${icoProject.symbol.toLowerCase()}`,
      reddit: `https://reddit.com/r/${icoProject.symbol.toLowerCase()}`
    },
    contract: {
      address: `0x${Math.random().toString(16).substr(2, 40)}`,
      network: 'ethereum',
      verified: Math.random() > 0.3
    },
    explorer_url: `https://etherscan.io/token/0x${Math.random().toString(16).substr(2, 40)}`,
    ucid: Math.floor(Math.random() * 99999).toString(),
    created_at: icoProject.created_at,
    updated_at: icoProject.updated_at
  }
}

// Little Pepe 코인 상세 정보 (이미지 기반)
export const mockLittlePepeDetail: CoinDetail = {
  id: 'little-pepe',
  name: 'Little Pepe',
  symbol: 'LILPEPE',
  rank: 1,
  logo_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMwMGRkMDAiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiMwMGRkMDAiLz4KICA8Y2lyY2xlIGN4PSI5IiBjeT0iOSIgcj0iMiIgZmlsbD0iYmxhY2siLz4KICA8Y2lyY2xlIGN4PSIxNSIgY3k9IjkiIHI9IjIiIGZpbGw9ImJsYWNrIi8+CiAgPHBhdGggZD0iTTkgMTVjMCAwIDIgMiA2IDJzNi0yIDYtMiIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPgo8L3N2Zz4=',
  current_price: 164729565.37,
  price_change_24h: -82364.78,
  price_change_percentage_24h: -0.05,
  market_cap: 5380000000000000, // ₩5.38P
  total_supply: 100000000000, // 100B
  max_supply: 100000000000, // 100B
  circulating_supply: 100000000000, // 100B
  profile_score: 52,
  risk_level: 'medium',
  website_url: 'https://littlepepe.com',
  social_media: {
    twitter: 'https://twitter.com/littlepepe',
    telegram: 'https://t.me/littlepepe',
    discord: 'https://discord.gg/littlepepe',
    reddit: 'https://reddit.com/r/littlepepe'
  },
  contract: {
    address: '0xddc2a8c4b270315',
    network: 'ethereum',
    verified: true
  },
  explorer_url: 'https://etherscan.io/token/0xddc2a8c4b270315',
  ucid: '37304',
  created_at: new Date('2024-01-01'),
  updated_at: new Date()
}

// 위험도 정보
export const mockRiskInfo: RiskInfo = {
  level: 'medium',
  reasons: [
    '낮은 유동성',
    '집중된 토큰 보유',
    '제한된 개발 활동',
    '불명확한 로드맵'
  ],
  warnings: [
    '투자 전 충분한 조사 필요',
    '소액으로 시작 권장',
    '손실 가능성 고려'
  ]
}

// 뉴스 데이터
export const mockCoinNews: CoinNews[] = [
  {
    id: '1',
    title: 'Little Pepe, 새로운 밈코인으로 주목받아',
    summary: '최근 출시된 Little Pepe가 커뮤니티에서 큰 관심을 받고 있습니다.',
    url: 'https://example.com/news/1',
    source: 'CryptoNews',
    published_at: new Date('2024-01-26'),
    sentiment: 'positive'
  },
  {
    id: '2',
    title: 'Little Pepe 거래량 급증, 24시간 내 300% 상승',
    summary: 'Little Pepe의 거래량이 급증하며 가격도 함께 상승하고 있습니다.',
    url: 'https://example.com/news/2',
    source: 'CoinDesk',
    published_at: new Date('2024-01-25'),
    sentiment: 'positive'
  }
]

// 커뮤니티 정보
export const mockCommunityInfo: CommunityInfo = {
  twitter_followers: 125000,
  telegram_members: 89000,
  reddit_subscribers: 45000,
  discord_members: 67000,
  social_mentions: 234000
}

// 이자농사 정보
export const mockYieldFarmingInfo: YieldFarmingInfo = {
  apy: 12.5,
  tvl: 2500000,
  staking_rewards: 125000,
  farming_pools: [
    {
      name: 'LILPEPE-ETH LP',
      apy: 15.2,
      tvl: 1200000,
      rewards: ['LILPEPE', 'ETH']
    },
    {
      name: 'LILPEPE-USDC LP',
      apy: 18.7,
      tvl: 800000,
      rewards: ['LILPEPE', 'USDC']
    }
  ]
}

// ICO 데이터를 기반으로 한 코인 상세 데이터들
const icoBasedCoins: CoinDetail[] = icoProjects.map(convertICOToCoinDetail)

// 추가 코인 데이터들
export const mockCoinDetails: CoinDetail[] = [
  mockLittlePepeDetail,
  ...icoBasedCoins,
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    rank: 1,
    logo_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmNzkzMWEiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
    current_price: 42000000,
    price_change_24h: 210000,
    price_change_percentage_24h: 0.5,
    market_cap: 820000000000000,
    total_supply: 21000000,
    max_supply: 21000000,
    circulating_supply: 19500000,
    profile_score: 95,
    risk_level: 'low',
    website_url: 'https://bitcoin.org',
    social_media: {
      twitter: 'https://twitter.com/bitcoin',
      reddit: 'https://reddit.com/r/bitcoin'
    },
    contract: {
      address: '',
      network: 'ethereum',
      verified: true
    },
    explorer_url: 'https://blockchain.info',
    ucid: '1',
    created_at: new Date('2009-01-03'),
    updated_at: new Date()
  }
]

// 코인 ID로 상세 정보 조회
export const getCoinDetail = (id: string): CoinDetail | null => {
  return mockCoinDetails.find(coin => coin.id === id) || null
}

// 모든 코인 목록 조회
export const getAllCoins = (): CoinDetail[] => {
  return mockCoinDetails
}
