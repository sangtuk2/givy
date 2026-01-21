import { Logo } from '../../components/common';
import { StockDetailCard } from '../../components/home';
import type { StockInfo } from '../../components/home';

interface StockDetailScreenProps {
  onNotification?: () => void;
  onProfile?: () => void;
  onTabChange?: (tab: 'home' | 'guide' | 'settings') => void;
  userName?: string;
}

function StockDetailScreen({
  onNotification,
  onProfile,
  onTabChange,
  userName = '기비',
}: StockDetailScreenProps) {
  // Mock Data - API 연동 시 이 객체만 교체하면 됨
  const stockInfo: StockInfo = {
    ticker: '360750',
    tickerName: 'JEPQ',
    index: 'NASDAQ',
    destination: '미국 기술주',
    brokerage: '토스증권',
    expectedAmount: 50000,
    descriptionTitle: `${userName} 님!`,
    descriptionBody: [
      'JEPQ는 애플, 엔비디아 같은 미국 1등 기술주에 투자하면서 매달 월세처럼 현금도 챙기는 상품이에요',
      '게다가 세계적인 은행 JP모건이 직접 관리해주니 더 든든하죠',
      '성장과 이자를 동시에 잡는 똑똑한 선택입니다!',
    ],
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        maxWidth: '402px',
        margin: '0 auto',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#F5F5F5',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 헤더 */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px 6px 24px',
          backgroundColor: '#F5F5F5',
        }}
      >
        <Logo width="24px" height="22px" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onNotification}
            style={{
              width: '24px',
              height: '24px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '2px 3px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8A6 6 0 1 0 6 8c0 7-3 9-3 9h18s-3-2-3-9zM13.73 21a2 2 0 0 1-3.46 0"
                stroke="#252525"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={onProfile}
            style={{
              width: '30px',
              height: '30px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '2.5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#252525" strokeWidth="2" />
              <circle cx="12" cy="10" r="3" stroke="#252525" strokeWidth="2" />
              <path
                d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855"
                stroke="#252525"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px' }}>
        {/* ========== 티켓 카드 (Ticket Card) ========== */}
        <div
          className="ticket-card"
          style={{
            width: '345px',
            margin: '23px auto 20px auto',
            padding: '12px 23px 10px 18px',
            borderRadius: '16px',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05)',
          }}
        >
          {/* 도착지 라벨 */}
          <p
            style={{
              margin: '0 0 4px 12px',
              fontFamily: 'Pretendard',
              fontSize: '12px',
              fontWeight: 500,
              color: '#a9a9a9',
            }}
          >
            도착지
          </p>

          {/* 출발 → 도착 구조 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            {/* 비행기 아이콘 */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ marginRight: '8px' }}
            >
              <path
                d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"
                stroke="#252525"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* S&P 500 */}
            <span
              style={{
                fontFamily: 'Pretendard',
                fontSize: '18px',
                fontWeight: 'bold',
                lineHeight: 1.6,
                letterSpacing: '-0.2px',
                color: '#252525',
                marginRight: '13px',
              }}
            >
              S&P 500
            </span>

            {/* 점선 */}
            <div
              style={{
                width: '77.5px',
                height: '1px',
                borderBottom: '2px dashed #757575',
                margin: '0 14px',
              }}
            />

            {/* 도착지 */}
            <span
              style={{
                fontFamily: 'Pretendard',
                fontSize: '18px',
                fontWeight: 'bold',
                lineHeight: 1.56,
                letterSpacing: '-0.18px',
                color: '#515151',
              }}
            >
              {stockInfo.destination}
            </span>
          </div>

          {/* 상품코드, 증권계좌, 예상 투자금 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              gap: '20px',
              paddingLeft: '12px',
            }}
          >
            <div>
              <p
                style={{
                  margin: '0',
                  fontFamily: 'Pretendard',
                  fontSize: '12px',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  letterSpacing: '-0.12px',
                  color: '#a9a9a9',
                }}
              >
                상품코드
              </p>
              <p
                style={{
                  margin: '2px 0 0 0',
                  fontFamily: 'Pretendard',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#252525',
                }}
              >
                {stockInfo.ticker}
              </p>
            </div>
            <div>
              <p
                style={{
                  margin: '0',
                  fontFamily: 'Pretendard',
                  fontSize: '12px',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  letterSpacing: '-0.12px',
                  color: '#a9a9a9',
                }}
              >
                증권계좌
              </p>
              <p
                style={{
                  margin: '2px 0 0 0',
                  fontFamily: 'Pretendard',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#252525',
                }}
              >
                {stockInfo.brokerage}
              </p>
            </div>
            <div>
              <p
                style={{
                  margin: '0',
                  fontFamily: 'Pretendard',
                  fontSize: '12px',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  letterSpacing: '-0.12px',
                  color: '#a9a9a9',
                }}
              >
                예상 투자금
              </p>
              <p
                style={{
                  margin: '2px 0 0 0',
                  fontFamily: 'Pretendard',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#252525',
                }}
              >
                {stockInfo.expectedAmount.toLocaleString()}원
              </p>
            </div>
          </div>
        </div>

        {/* ========== 상세 카드 (컴포넌트) ========== */}
        <StockDetailCard stockInfo={stockInfo} />
      </div>

      {/* 바텀 네비게이션 */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          height: '90px',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 -4px 20px 0 rgba(0, 0, 0, 0.12)',
          paddingTop: '21px',
          borderRadius: '20px 20px 0 0',
        }}
      >
        <button
          onClick={() => onTabChange?.('guide')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="2" stroke="#a8a8a8" strokeWidth="2" />
            <path d="M8 10h8M8 14h5" stroke="#a8a8a8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <button
          onClick={() => onTabChange?.('home')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"
              fill="#7681fc"
              stroke="#7681fc"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          onClick={() => onTabChange?.('settings')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="#a8a8a8" strokeWidth="2" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="#a8a8a8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
    </div>
  );
}

export default StockDetailScreen;
