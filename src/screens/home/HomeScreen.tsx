import { Logo, Character } from '../../components/common';

interface HomeScreenProps {
  onCheckIn?: () => void;
  onSkipChallenge?: () => void;
  onNotification?: () => void;
  onProfile?: () => void;
  onTabChange?: (tab: 'home' | 'guide' | 'settings') => void;
  userName?: string;
  expectedInvestment?: string;
  destination?: string;
}

function HomeScreen({
  onCheckIn,
  onSkipChallenge,
  onNotification,
  onProfile,
  onTabChange,
  userName = '기비',
  expectedInvestment = '50,000원',
  destination = '미국 기술주',
}: HomeScreenProps) {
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

        {/* ========== Card Wrapper (두 섹션을 감싸는 컨테이너) ========== */}
        <div
          className="card-wrapper"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '23px auto 16px auto',
            width: '345px',
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05), 0 2px 8px 0 rgba(0, 0, 0, 0.05)',
            overflow: 'hidden',
          }}
        >
          {/* ========== 상단 섹션 (card-top-section) ========== */}
          <div
            className="card-top-section"
            style={{
              width: '100%',
              padding: '14px 21px 0 21px',
              boxSizing: 'border-box',
            }}
          >
            {/* 타이틀 */}
            <h2
              style={{
                width: '263px',
                margin: '0 0 20px 0',
                fontFamily: 'Pretendard',
                fontSize: '24px',
                fontWeight: 'bold',
                lineHeight: 1.5,
                letterSpacing: '-0.24px',
                textAlign: 'left',
                color: '#252525',
              }}
            >
              투자의 첫 걸음,
              <br />
              스타트 챌린지가 곧 출발해요
            </h2>

            {/* 캐릭터 이미지 */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                margin: '0 0 20px 0',
              }}
            >
              <Character type="yellow" width="172.8px" height="172.8px" />
            </div>

            {/* 예상 투자금 & 도착지 */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-start',
                gap: '70px',
              }}
            >
              <div>
                <p
                  style={{
                    margin: '0',
                    fontFamily: 'Pretendard',
                    fontSize: '14px',
                    fontWeight: 500,
                    lineHeight: 1.57,
                    letterSpacing: '-0.14px',
                    textAlign: 'left',
                    color: '#a9a9a9',
                  }}
                >
                  예상 투자금
                </p>
                <p
                  style={{
                    margin: '4px 0 0 0',
                    fontFamily: 'Pretendard',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    lineHeight: 1.6,
                    letterSpacing: '-0.2px',
                    textAlign: 'left',
                    color: '#252525',
                  }}
                >
                  {expectedInvestment}
                </p>
              </div>
              <div>
                <p
                  style={{
                    margin: '0',
                    fontFamily: 'Pretendard',
                    fontSize: '14px',
                    fontWeight: 500,
                    lineHeight: 1.57,
                    letterSpacing: '-0.14px',
                    textAlign: 'left',
                    color: '#a9a9a9',
                  }}
                >
                  도착지
                </p>
                <p
                  style={{
                    margin: '4px 0 0 0',
                    fontFamily: 'Pretendard',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    lineHeight: 1.6,
                    letterSpacing: '-0.2px',
                    textAlign: 'left',
                    color: '#252525',
                  }}
                >
                  {destination}
                </p>
              </div>
            </div>

            {/* 점선 구분선 */}
            <div
              style={{
                width: '308.2px',
                margin: '24px auto 0 auto',
                borderBottom: '1px dashed #c0c0c0',
              }}
            />
          </div>

          {/* ========== 하단 섹션 (card-bottom-section) ========== */}
          <div
            className="card-bottom-section"
            style={{
              width: '100%',
              minHeight: '140px',
              padding: '25px 24px 20px 24px',
              backgroundColor: '#f7f7f7',
              boxSizing: 'border-box',
            }}
          >
            {/* 체크인 하기 버튼 */}
            <button
              onClick={onCheckIn}
              style={{
                width: '160px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: '#dee0fa',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'Pretendard',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#545fe8',
                display: 'block',
                margin: '0 auto 18px auto',
              }}
            >
              체크인 하기
            </button>

            {/* 설명 텍스트 */}
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '14px',
                fontWeight: 500,
                color: '#656565',
                textAlign: 'center',
                lineHeight: 1.57,
                letterSpacing: '-0.14px',
                margin: '0',
              }}
            >
              {userName} 님이 원하는 [{destination}] 투자를
              <br />
              가장 쉽게 시작하는 방법이에요
            </p>
          </div>
        </div>
        {/* ========== Card Wrapper 끝 ========== */}

        {/* 스타트 챌린지 건너뛰기 (프레임 밖) */}
        <button
          onClick={onSkipChallenge}
          style={{
            width: '110px',
            height: '18px',
            padding: '0 9px 0 10px',
            borderRadius: '4px',
            border: 'solid 0.5px #cbcbcb',
            backgroundColor: '#dedede',
            cursor: 'pointer',
            fontFamily: 'Pretendard',
            fontSize: '9px',
            fontWeight: 'normal',
            lineHeight: 1.8,
            letterSpacing: '-0.1px',
            color: '#595959',
            display: 'block',
            margin: '16px auto 0 auto',
          }}
        >
          스타트 챌린지 건너뛰기
        </button>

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

export default HomeScreen;
