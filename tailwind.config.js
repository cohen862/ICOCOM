/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 커스텀 컬러 팔레트 (개발계획서의 디자인 가이드라인 반영)
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#1a365d',  // 메인 컬러
          600: '#2d3748',  // 서브 컬러
          900: '#0c1419',
        },
        success: {
          500: '#38a169',  // 상승, 성공
        },
        danger: {
          500: '#e53e3e',  // 하락, 위험
        },
        warning: {
          500: '#dd6b20',  // 경고
        }
      },
      // 커스텀 폰트 패밀리
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      // 커스텀 박스 섀도우
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
