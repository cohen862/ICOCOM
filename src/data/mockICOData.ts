/**
 * 임시 ICO 데이터
 * 개발 및 테스트용 샘플 데이터
 * 실제 API 연동 전까지 사용되는 모의 데이터
 */

import type { ICOProject, ICOListItem, TrendingICO, PriceChangeDirection } from '../types/ico'
import type { ICOCategory, ICOStatus } from '../types/ico'

// 로컬 SVG 아이콘 데이터 URL (네트워크 의존성 제거)
const SAMPLE_LOGOS = [
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxYTM2NWQiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmNzkzMWEiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmM2JhMmYiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMwMDMzYWQiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxNGYxOTUiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiM4MjQ3ZTUiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNlODQxNDIiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMyYTVhZGEiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNmZjAwN2EiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+',
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiNiNjUwOWUiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CiAgPHBhdGggZD0iTTEyIDJMMiA3djEwbDEwIDUgMTAtNSVWN3oiLz4KICA8cGF0aCBkPSJNMTIgMTJsMTAgNVY3bC0xMCA1eiIvPgo8L3N2Zz4KPC9zdmc+'
]

// 현재 날짜 기준으로 날짜 생성 함수
const createDate = (daysFromNow: number): Date => {
  const date = new Date()
  date.setDate(date.getDate() + daysFromNow)
  return date
}

// 랜덤 가격 변동률 생성 (-20% ~ +30%)
const randomPriceChange = (): { change: number; direction: PriceChangeDirection } => {
  const change = (Math.random() - 0.4) * 50 // -20 ~ +30 범위
  const direction: PriceChangeDirection = change > 0.5 ? 'up' : change < -0.5 ? 'down' : 'neutral'
  return { change: Number(change.toFixed(2)), direction }
}

// 임시 ICO 프로젝트 데이터 생성
export const mockICOProjects: ICOProject[] = [
  {
    id: 'ico-001',
    name: 'DeFiNext Protocol',
    symbol: 'DFN',
    description: '차세대 탈중앙화 금융 프로토콜로, 높은 수익률과 안전성을 보장하는 혁신적인 DeFi 솔루션을 제공합니다.',
    category: 'defi',
    status: 'active',
    price: 0.85,
    change_24h: 0.08,
    change_percentage_24h: 12.5,
    price_direction: 'up',
    market_cap: 42500000,
    volume_24h: 3200000,
    total_supply: 100000000,
    circulating_supply: 50000000,
    token_price: 0.80,
    soft_cap: 5000000,
    hard_cap: 15000000,
    raised_amount: 8500000,
    start_date: createDate(-15),
    end_date: createDate(45),
    website: 'https://definext.io',
    whitepaper: 'https://definext.io/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[0],
    rating: 4.5,
    is_trending: true,
    is_featured: true,
    created_at: createDate(-30),
    updated_at: new Date()
  },
  {
    id: 'ico-002',
    name: 'MetaWorld Gaming',
    symbol: 'MGT',
    description: '메타버스 게임 생태계를 구축하는 혁신적인 플랫폼으로, 사용자들이 가상 세계에서 새로운 경험을 즐길 수 있습니다.',
    category: 'gaming',
    status: 'active',
    price: 1.25,
    change_24h: -0.15,
    change_percentage_24h: -8.3,
    price_direction: 'down',
    market_cap: 75000000,
    volume_24h: 5800000,
    total_supply: 80000000,
    circulating_supply: 60000000,
    token_price: 1.20,
    soft_cap: 8000000,
    hard_cap: 25000000,
    raised_amount: 18500000,
    start_date: createDate(-10),
    end_date: createDate(50),
    website: 'https://metaworldgaming.com',
    whitepaper: 'https://metaworldgaming.com/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[1],
    rating: 4.2,
    is_trending: true,
    is_featured: false,
    created_at: createDate(-25),
    updated_at: new Date()
  },
  {
    id: 'ico-003',
    name: 'GreenChain Energy',
    symbol: 'GCE',
    description: '블록체인 기반 재생에너지 거래 플랫폼으로, 친환경 에너지의 투명하고 효율적인 거래를 실현합니다.',
    category: 'infrastructure',
    status: 'upcoming',
    price: 0.45,
    change_24h: 0.02,
    change_percentage_24h: 4.7,
    price_direction: 'up',
    market_cap: 0,
    volume_24h: 0,
    total_supply: 200000000,
    circulating_supply: 0,
    token_price: 0.40,
    soft_cap: 3000000,
    hard_cap: 12000000,
    raised_amount: 0,
    start_date: createDate(7),
    end_date: createDate(67),
    website: 'https://greenchain.energy',
    whitepaper: 'https://greenchain.energy/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[2],
    rating: 4.8,
    is_trending: false,
    is_featured: true,
    created_at: createDate(-20),
    updated_at: new Date()
  },
  {
    id: 'ico-004',
    name: 'AI Oracle Network',
    symbol: 'AON',
    description: '인공지능 기반 오라클 네트워크로, 스마트 컨트랙트에 정확하고 신뢰할 수 있는 외부 데이터를 제공합니다.',
    category: 'ai',
    status: 'active',
    price: 2.15,
    change_24h: 0.32,
    change_percentage_24h: 17.5,
    price_direction: 'up',
    market_cap: 129000000,
    volume_24h: 8700000,
    total_supply: 60000000,
    circulating_supply: 60000000,
    token_price: 2.00,
    soft_cap: 10000000,
    hard_cap: 30000000,
    raised_amount: 28500000,
    start_date: createDate(-20),
    end_date: createDate(25),
    website: 'https://aioracle.network',
    whitepaper: 'https://aioracle.network/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[3],
    rating: 4.6,
    is_trending: true,
    is_featured: true,
    created_at: createDate(-35),
    updated_at: new Date()
  },
  {
    id: 'ico-005',
    name: 'SocialFi Connect',
    symbol: 'SFC',
    description: '소셜 미디어와 DeFi를 결합한 혁신적인 플랫폼으로, 사용자의 소셜 활동이 수익으로 연결되는 새로운 생태계를 제공합니다.',
    category: 'social',
    status: 'ended',
    price: 0.95,
    change_24h: -0.05,
    change_percentage_24h: -5.2,
    price_direction: 'down',
    market_cap: 95000000,
    volume_24h: 4200000,
    total_supply: 150000000,
    circulating_supply: 100000000,
    token_price: 0.80,
    soft_cap: 6000000,
    hard_cap: 20000000,
    raised_amount: 20000000,
    start_date: createDate(-60),
    end_date: createDate(-5),
    website: 'https://socialfi.connect',
    whitepaper: 'https://socialfi.connect/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[4],
    rating: 4.1,
    is_trending: false,
    is_featured: false,
    created_at: createDate(-75),
    updated_at: new Date()
  },
  {
    id: 'ico-006',
    name: 'NFT Marketplace Pro',
    symbol: 'NMP',
    description: '전문 아티스트와 컬렉터를 위한 프리미엄 NFT 마켓플레이스로, 고품질 디지털 아트의 거래를 전문으로 합니다.',
    category: 'nft',
    status: 'active',
    price: 3.45,
    change_24h: 0.18,
    change_percentage_24h: 5.5,
    price_direction: 'up',
    market_cap: 172500000,
    volume_24h: 12400000,
    total_supply: 50000000,
    circulating_supply: 50000000,
    token_price: 3.20,
    soft_cap: 12000000,
    hard_cap: 40000000,
    raised_amount: 35800000,
    start_date: createDate(-25),
    end_date: createDate(35),
    website: 'https://nftmarketplacepro.com',
    whitepaper: 'https://nftmarketplacepro.com/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[5],
    rating: 4.3,
    is_trending: true,
    is_featured: false,
    created_at: createDate(-40),
    updated_at: new Date()
  },
  {
    id: 'ico-007',
    name: 'PrivacyShield Protocol',
    symbol: 'PSP',
    description: '개인정보 보호에 특화된 블록체인 프로토콜로, 완전한 익명성과 보안을 보장하는 거래 환경을 제공합니다.',
    category: 'privacy',
    status: 'upcoming',
    price: 1.80,
    change_24h: 0.00,
    change_percentage_24h: 0.0,
    price_direction: 'neutral',
    market_cap: 0,
    volume_24h: 0,
    total_supply: 75000000,
    circulating_supply: 0,
    token_price: 1.50,
    soft_cap: 7500000,
    hard_cap: 22500000,
    raised_amount: 0,
    start_date: createDate(14),
    end_date: createDate(74),
    website: 'https://privacyshield.protocol',
    whitepaper: 'https://privacyshield.protocol/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[6],
    rating: 4.7,
    is_trending: false,
    is_featured: true,
    created_at: createDate(-15),
    updated_at: new Date()
  },
  {
    id: 'ico-008',
    name: 'CloudChain Storage',
    symbol: 'CCS',
    description: '탈중앙화된 클라우드 스토리지 솔루션으로, 안전하고 경제적인 데이터 저장 서비스를 제공합니다.',
    category: 'infrastructure',
    status: 'active',
    price: 0.65,
    change_24h: 0.12,
    change_percentage_24h: 22.6,
    price_direction: 'up',
    market_cap: 65000000,
    volume_24h: 7200000,
    total_supply: 120000000,
    circulating_supply: 100000000,
    token_price: 0.50,
    soft_cap: 4000000,
    hard_cap: 15000000,
    raised_amount: 12800000,
    start_date: createDate(-18),
    end_date: createDate(42),
    website: 'https://cloudchain.storage',
    whitepaper: 'https://cloudchain.storage/whitepaper.pdf',
    logo_url: SAMPLE_LOGOS[7],
    rating: 4.4,
    is_trending: true,
    is_featured: false,
    created_at: createDate(-28),
    updated_at: new Date()
  }
]

// ICO 리스트 아이템 데이터 (간소화된 버전)
export const mockICOListItems: ICOListItem[] = mockICOProjects.map(project => ({
  id: project.id,
  name: project.name,
  symbol: project.symbol,
  price: project.price,
  change_percentage_24h: project.change_percentage_24h,
  price_direction: project.price_direction,
  market_cap: project.market_cap,
  logo_url: project.logo_url,
  category: project.category,
  status: project.status,
  is_trending: project.is_trending
}))

// 트렌딩 ICO 데이터 (상위 5개)
export const mockTrendingICOs: TrendingICO[] = mockICOProjects
  .filter(project => project.is_trending)
  .sort((a, b) => b.change_percentage_24h - a.change_percentage_24h)
  .slice(0, 5)
  .map((project, index) => ({
    id: project.id,
    name: project.name,
    symbol: project.symbol,
    change_percentage_24h: project.change_percentage_24h,
    logo_url: project.logo_url,
    rank: index + 1
  }))

// 카테고리별 ICO 통계
export const mockCategoryStats = {
  defi: { count: 1, total_market_cap: 42500000 },
  gaming: { count: 1, total_market_cap: 75000000 },
  infrastructure: { count: 2, total_market_cap: 65000000 },
  ai: { count: 1, total_market_cap: 129000000 },
  social: { count: 1, total_market_cap: 95000000 },
  nft: { count: 1, total_market_cap: 172500000 },
  privacy: { count: 1, total_market_cap: 0 },
  metaverse: { count: 0, total_market_cap: 0 },
  exchange: { count: 0, total_market_cap: 0 },
  other: { count: 0, total_market_cap: 0 }
}

// 상태별 ICO 통계
export const mockStatusStats = {
  active: { count: 5, percentage: 62.5 },
  upcoming: { count: 2, percentage: 25.0 },
  ended: { count: 1, percentage: 12.5 },
  cancelled: { count: 0, percentage: 0 }
}

// 추가 임시 데이터를 생성하는 함수들
export const generateRandomICOData = (count: number): ICOListItem[] => {
  const categories: ICOCategory[] = ['defi', 'gaming', 'ai', 'nft', 'infrastructure', 'social', 'privacy']
  const statuses: ICOStatus[] = ['active', 'upcoming', 'ended']
  const names = [
    'BlockChain Finance', 'Crypto Gaming Hub', 'AI Data Network', 'Digital Art Platform',
    'Smart Contract Tools', 'Social Token Economy', 'Privacy First Protocol', 'Metaverse Builder',
    'DeFi Yield Farm', 'NFT Creator Studio', 'Cross Chain Bridge', 'Gaming Economy',
    'Oracle Price Feed', 'Decentralized Storage', 'Identity Verification', 'Prediction Market'
  ]

  return Array.from({ length: count }, (_, index) => {
    const { change, direction } = randomPriceChange()
    const price = Math.random() * 10 + 0.1
    const marketCap = Math.random() * 200000000 + 5000000

    return {
      id: `ico-${String(index + 100).padStart(3, '0')}`,
      name: names[index % names.length],
      symbol: names[index % names.length].split(' ').map(w => w[0]).join('').toUpperCase(),
      price: Number(price.toFixed(3)),
      change_percentage_24h: change,
      price_direction: direction,
      market_cap: Math.floor(marketCap),
      logo_url: SAMPLE_LOGOS[index % SAMPLE_LOGOS.length],
      category: categories[index % categories.length],
      status: statuses[index % statuses.length],
      is_trending: Math.random() > 0.7
    }
  })
}

// 페이지네이션 지원 함수
export const getPaginatedICOData = (
  page: number,
  pageSize: number,
  data: ICOListItem[] = mockICOListItems
) => {
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const items = data.slice(startIndex, endIndex)
  
  return {
    items,
    pagination: {
      page,
      page_size: pageSize,
      total_count: data.length,
      total_pages: Math.ceil(data.length / pageSize),
      has_next: endIndex < data.length,
      has_previous: page > 1
    }
  }
}

// 검색 기능 지원 함수
export const searchICOData = (
  query: string,
  data: ICOListItem[] = mockICOListItems
): ICOListItem[] => {
  if (!query.trim()) return data

  const searchTerm = query.toLowerCase().trim()
  
  // 최소 검색어 길이 체크 (2글자 이상)
  if (searchTerm.length < 2) {
    return []
  }

  return data.filter(item => {
    const name = item.name.toLowerCase()
    const symbol = item.symbol.toLowerCase()
    const category = item.category.toLowerCase()
    
    // 정확한 매칭 우선
    if (name === searchTerm || symbol === searchTerm) {
      return true
    }
    
    // 단어 단위 매칭 (공백으로 구분된 단어들)
    const searchWords = searchTerm.split(/\s+/).filter(word => word.length > 0)
    const nameWords = name.split(/\s+/)
    const symbolWords = symbol.split(/\s+/)
    
    // 모든 검색 단어가 이름이나 심볼에 포함되어야 함
    const allWordsMatch = searchWords.every(searchWord => 
      nameWords.some(nameWord => nameWord.includes(searchWord)) ||
      symbolWords.some(symbolWord => symbolWord.includes(searchWord)) ||
      category.includes(searchWord)
    )
    
    if (allWordsMatch) {
      return true
    }
    
    // 부분 매칭 (긴 검색어의 경우)
    if (searchTerm.length >= 3) {
      return name.includes(searchTerm) || 
             symbol.includes(searchTerm) ||
             category.includes(searchTerm)
    }
    
    return false
  })
}

// 필터링 기능 지원 함수
export const filterICOData = (
  filters: {
    categories?: ICOCategory[]
    statuses?: ICOStatus[]
    priceRange?: [number, number]
    marketCapRange?: [number, number]
  },
  data: ICOListItem[] = mockICOListItems
): ICOListItem[] => {
  return data.filter(item => {
    // 카테고리 필터
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(item.category)) return false
    }

    // 상태 필터
    if (filters.statuses && filters.statuses.length > 0) {
      if (!filters.statuses.includes(item.status)) return false
    }

    // 가격 범위 필터
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      if (item.price < min || item.price > max) return false
    }

    // 시가총액 범위 필터
    if (filters.marketCapRange) {
      const [min, max] = filters.marketCapRange
      if (item.market_cap < min || item.market_cap > max) return false
    }

    return true
  })
}
