/**
 * API 관련 TypeScript 타입 정의
 * 외부 API (CoinGecko, CoinMarketCap 등) 응답 구조를 정의합니다.
 */

import { BaseApiResponse, PaginationInfo } from './common'
import { ICOProject, ICOListItem, TrendingICO } from './ico'

// CoinGecko API 응답 타입들
export namespace CoinGeckoAPI {
  // 코인 목록 응답
  export interface CoinListResponse {
    id: string
    symbol: string
    name: string
    image: string
    current_price: number
    market_cap: number
    market_cap_rank: number
    fully_diluted_valuation: number
    total_volume: number
    high_24h: number
    low_24h: number
    price_change_24h: number
    price_change_percentage_24h: number
    market_cap_change_24h: number
    market_cap_change_percentage_24h: number
    circulating_supply: number
    total_supply: number
    max_supply: number
    ath: number
    ath_change_percentage: number
    ath_date: string
    atl: number
    atl_change_percentage: number
    atl_date: string
    roi: any
    last_updated: string
  }

  // 코인 상세 정보 응답
  export interface CoinDetailResponse {
    id: string
    symbol: string
    name: string
    description: {
      en: string
      ko?: string
    }
    links: {
      homepage: string[]
      blockchain_site: string[]
      official_forum_url: string[]
      chat_url: string[]
      announcement_url: string[]
      twitter_screen_name: string
      facebook_username: string
      bitcointalk_thread_identifier: any
      telegram_channel_identifier: string
      subreddit_url: string
      repos_url: {
        github: string[]
        bitbucket: string[]
      }
    }
    image: {
      thumb: string
      small: string
      large: string
    }
    country_origin: string
    genesis_date: string
    sentiment_votes_up_percentage: number
    sentiment_votes_down_percentage: number
    market_cap_rank: number
    coingecko_rank: number
    coingecko_score: number
    developer_score: number
    community_score: number
    liquidity_score: number
    public_interest_score: number
    market_data: {
      current_price: {
        usd: number
        krw: number
      }
      total_value_locked: any
      mcap_to_tvl_ratio: any
      fdv_to_tvl_ratio: any
      roi: any
      ath: {
        usd: number
        krw: number
      }
      ath_change_percentage: {
        usd: number
        krw: number
      }
      ath_date: {
        usd: string
        krw: string
      }
      atl: {
        usd: number
        krw: number
      }
      atl_change_percentage: {
        usd: number
        krw: number
      }
      atl_date: {
        usd: string
        krw: string
      }
      market_cap: {
        usd: number
        krw: number
      }
      market_cap_rank: number
      fully_diluted_valuation: {
        usd: number
        krw: number
      }
      total_volume: {
        usd: number
        krw: number
      }
      high_24h: {
        usd: number
        krw: number
      }
      low_24h: {
        usd: number
        krw: number
      }
      price_change_24h: number
      price_change_percentage_24h: number
      price_change_percentage_7d: number
      price_change_percentage_14d: number
      price_change_percentage_30d: number
      price_change_percentage_60d: number
      price_change_percentage_200d: number
      price_change_percentage_1y: number
      market_cap_change_24h: number
      market_cap_change_percentage_24h: number
      price_change_24h_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_1h_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_24h_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_7d_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_14d_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_30d_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_60d_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_200d_in_currency: {
        usd: number
        krw: number
      }
      price_change_percentage_1y_in_currency: {
        usd: number
        krw: number
      }
      market_cap_change_24h_in_currency: {
        usd: number
        krw: number
      }
      market_cap_change_percentage_24h_in_currency: {
        usd: number
        krw: number
      }
      total_supply: number
      max_supply: number
      circulating_supply: number
      last_updated: string
    }
    community_data: {
      facebook_likes: any
      twitter_followers: number
      reddit_average_posts_48h: number
      reddit_average_comments_48h: number
      reddit_subscribers: number
      reddit_accounts_active_48h: number
      telegram_channel_user_count: any
    }
    developer_data: {
      forks: number
      stars: number
      subscribers: number
      total_issues: number
      closed_issues: number
      pull_requests_merged: number
      pull_request_contributors: number
      code_additions_deletions_4_weeks: {
        additions: number
        deletions: number
      }
      commit_count_4_weeks: number
      last_4_weeks_commit_activity_series: number[]
    }
    public_interest_stats: {
      alexa_rank: number
      bing_matches: any
    }
    status_updates: any[]
    last_updated: string
  }

  // 가격 히스토리 응답
  export interface PriceHistoryResponse {
    prices: [number, number][]        // [timestamp, price]
    market_caps: [number, number][]   // [timestamp, market_cap]
    total_volumes: [number, number][] // [timestamp, volume]
  }

  // 트렌딩 코인 응답
  export interface TrendingResponse {
    coins: {
      item: {
        id: string
        coin_id: number
        name: string
        symbol: string
        market_cap_rank: number
        thumb: string
        small: string
        large: string
        slug: string
        price_btc: number
        score: number
      }
    }[]
  }
}

// 우리 서비스의 내부 API 응답 타입들
export namespace ICOCOMAPI {
  // ICO 목록 조회 응답
  export interface GetICOListResponse extends BaseApiResponse<ICOListItem[]> {
    pagination: PaginationInfo
    filters_applied: {
      category?: string[]
      status?: string[]
      price_range?: [number, number]
    }
  }

  // ICO 상세 정보 조회 응답
  export interface GetICODetailResponse extends BaseApiResponse<ICOProject> {}

  // 트렌딩 ICO 조회 응답
  export interface GetTrendingICOResponse extends BaseApiResponse<TrendingICO[]> {}

  // ICO 검색 응답
  export interface SearchICOResponse extends BaseApiResponse<ICOListItem[]> {
    search_query: string
    search_count: number
    suggestions?: string[]
  }

  // 즐겨찾기 관련 응답
  export interface WishlistResponse extends BaseApiResponse<{
    wishlist_count: number
    projects: ICOListItem[]
  }> {}

  export interface AddToWishlistResponse extends BaseApiResponse<{
    project_id: string
    added: boolean
  }> {}

  export interface RemoveFromWishlistResponse extends BaseApiResponse<{
    project_id: string
    removed: boolean
  }> {}
}

// API 요청 파라미터 타입들
export interface GetICOListParams {
  page?: number
  page_size?: number
  category?: string[]
  status?: string[]
  price_min?: number
  price_max?: number
  market_cap_min?: number
  market_cap_max?: number
  sort_by?: 'name' | 'price' | 'change_24h' | 'market_cap' | 'volume_24h'
  sort_order?: 'asc' | 'desc'
  search?: string
}

export interface GetPriceHistoryParams {
  project_id: string
  days: number
  interval?: 'daily' | 'hourly'
}

export interface SearchICOParams {
  query: string
  limit?: number
  categories?: string[]
}

// WebSocket 메시지 타입들
export interface WSMessage<T = any> {
  type: string
  data: T
  timestamp: string
}

export interface WSPriceUpdate {
  project_id: string
  price: number
  change_24h: number
  change_percentage_24h: number
  volume_24h: number
  timestamp: string
}

export interface WSMarketUpdate {
  projects: {
    id: string
    price: number
    change_percentage_24h: number
  }[]
  timestamp: string
}

// 에러 응답 타입들
export interface APIError {
  success: false
  error: {
    code: string
    message: string
    details?: any
  }
  timestamp: string
}

// 서비스별 API 클라이언트 설정
export interface APIClientConfig {
  baseURL: string
  timeout: number
  retries: number
  apiKey?: string
  rateLimit?: {
    requests: number
    windowMs: number
  }
}

export interface CoinGeckoConfig extends APIClientConfig {
  apiKey?: string
  pro: boolean
}

export interface CoinMarketCapConfig extends APIClientConfig {
  apiKey: string
}

// API 상태 추적
export interface APIStatus {
  service: 'coingecko' | 'coinmarketcap' | 'internal'
  status: 'online' | 'offline' | 'degraded'
  last_check: Date
  response_time: number
  error_rate: number
}

