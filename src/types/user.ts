/**
 * 사용자 관련 TypeScript 타입 정의
 * 사용자 인증, 프로필, 설정 등과 관련된 타입들을 정의합니다.
 */

import { BaseApiResponse } from './common'
import { ICOListItem } from './ico'

// 사용자 역할
export type UserRole = 'user' | 'admin' | 'moderator'

// 사용자 상태
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending_verification'

// 인증 제공자
export type AuthProvider = 'email' | 'google' | 'github' | 'metamask' | 'wallet_connect'

// 사용자 기본 정보
export interface User {
  id: string
  email: string
  username: string
  display_name?: string
  avatar_url?: string
  role: UserRole
  status: UserStatus
  email_verified: boolean
  created_at: Date
  updated_at: Date
  last_login?: Date
}

// 사용자 프로필 정보
export interface UserProfile extends User {
  bio?: string
  location?: string
  website?: string
  social_links?: {
    twitter?: string
    linkedin?: string
    telegram?: string
  }
  preferences: UserPreferences
  statistics: UserStatistics
}

// 사용자 설정/선호도
export interface UserPreferences {
  // 테마 설정
  theme: 'light' | 'dark' | 'auto'
  
  // 언어 설정
  language: 'ko' | 'en'
  
  // 통화 설정
  currency: 'USD' | 'KRW' | 'BTC' | 'ETH'
  
  // 알림 설정
  notifications: {
    email_enabled: boolean
    push_enabled: boolean
    price_alerts: boolean
    new_ico_alerts: boolean
    trending_alerts: boolean
    portfolio_updates: boolean
    newsletter: boolean
  }
  
  // 디스플레이 설정
  display: {
    compact_mode: boolean
    show_portfolio_value: boolean
    default_chart_period: '1D' | '7D' | '30D' | '90D' | '1Y'
    items_per_page: 20 | 50 | 100
  }
  
  // 개인정보 설정
  privacy: {
    profile_public: boolean
    portfolio_public: boolean
    activity_public: boolean
  }
}

// 사용자 통계
export interface UserStatistics {
  total_investments: number
  total_profit_loss: number
  favorite_categories: string[]
  joining_days: number
  portfolio_value?: number
  total_ico_participated: number
  successful_predictions: number
  reputation_score: number
}

// 인증 관련 타입들
export interface LoginCredentials {
  email: string
  password: string
  remember_me?: boolean
}

export interface RegisterCredentials {
  email: string
  password: string
  username: string
  display_name?: string
  agree_terms: boolean
  agree_privacy: boolean
  newsletter_subscribe?: boolean
}

export interface AuthResponse extends BaseApiResponse<{
  user: User
  access_token: string
  refresh_token: string
  expires_in: number
}> {}

export interface RefreshTokenResponse extends BaseApiResponse<{
  access_token: string
  expires_in: number
}> {}

// 비밀번호 관련
export interface ChangePasswordRequest {
  current_password: string
  new_password: string
  confirm_password: string
}

export interface ResetPasswordRequest {
  email: string
}

export interface ResetPasswordConfirm {
  token: string
  new_password: string
  confirm_password: string
}

// 이메일 인증
export interface EmailVerificationRequest {
  email: string
}

export interface EmailVerificationConfirm {
  token: string
}

// 위시리스트 관련
export interface WishlistItem {
  id: string
  user_id: string
  project: ICOListItem
  added_at: Date
  notes?: string
}

export interface UserWishlist {
  items: WishlistItem[]
  total_count: number
  last_updated: Date
}

// 포트폴리오 관련 (미래 확장용)
export interface PortfolioItem {
  id: string
  user_id: string
  project_id: string
  project: ICOListItem
  quantity: number
  purchase_price: number
  purchase_date: Date
  current_value: number
  profit_loss: number
  profit_loss_percentage: number
}

export interface UserPortfolio {
  items: PortfolioItem[]
  total_value: number
  total_invested: number
  total_profit_loss: number
  total_profit_loss_percentage: number
  last_updated: Date
}

// 알림 관련
export interface NotificationItem {
  id: string
  user_id: string
  type: 'price_alert' | 'new_ico' | 'trending' | 'portfolio' | 'system'
  title: string
  message: string
  data?: any
  read: boolean
  created_at: Date
}

export interface UserNotifications {
  unread_count: number
  items: NotificationItem[]
  pagination: {
    page: number
    total_pages: number
    has_more: boolean
  }
}

// 활동 기록
export interface UserActivity {
  id: string
  user_id: string
  type: 'view_project' | 'add_wishlist' | 'remove_wishlist' | 'search' | 'filter'
  data: any
  ip_address?: string
  user_agent?: string
  created_at: Date
}

// API 응답 타입들
export interface GetUserProfileResponse extends BaseApiResponse<UserProfile> {}

export interface UpdateUserProfileResponse extends BaseApiResponse<UserProfile> {}

export interface GetWishlistResponse extends BaseApiResponse<UserWishlist> {}

export interface AddToWishlistResponse extends BaseApiResponse<{
  project_id: string
  added: boolean
}> {}

export interface RemoveFromWishlistResponse extends BaseApiResponse<{
  project_id: string
  removed: boolean
}> {}

export interface GetNotificationsResponse extends BaseApiResponse<UserNotifications> {}

export interface MarkNotificationReadResponse extends BaseApiResponse<{
  notification_id: string
  read: boolean
}> {}

// 폼 관련 타입들
export interface LoginFormData {
  email: string
  password: string
  remember_me: boolean
}

export interface RegisterFormData {
  email: string
  password: string
  confirm_password: string
  username: string
  display_name: string
  agree_terms: boolean
  agree_privacy: boolean
  newsletter_subscribe: boolean
}

export interface ProfileUpdateFormData {
  display_name: string
  bio: string
  location: string
  website: string
  social_links: {
    twitter: string
    linkedin: string
    telegram: string
  }
}

// 인증 상태 관리
export interface AuthState {
  isAuthenticated: boolean
  user: User | null
  token: string | null
  refreshToken: string | null
  loading: boolean
  error: string | null
}

// 소셜 로그인 관련
export interface SocialAuthProvider {
  name: AuthProvider
  displayName: string
  icon: string
  color: string
}

export interface SocialAuthResponse extends BaseApiResponse<{
  user: User
  access_token: string
  refresh_token: string
  is_new_user: boolean
}> {}

// 계정 설정 관련
export interface AccountSettings {
  two_factor_enabled: boolean
  login_notifications: boolean
  password_last_changed: Date
  active_sessions: UserSession[]
}

export interface UserSession {
  id: string
  device_name: string
  ip_address: string
  location?: string
  user_agent: string
  created_at: Date
  last_active: Date
  is_current: boolean
}

// 계정 삭제 관련
export interface DeleteAccountRequest {
  password: string
  reason?: string
  feedback?: string
}

