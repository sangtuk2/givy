import EmptyView from './EmptyView';

// Stock Info 데이터 타입
export interface StockInfoData {
  ticker?: string;
  tickerName?: string;
  index?: string;
  company?: string;
  expectedAmount?: number;
  title?: string;
  description?: string[];
}

interface StockInfoCardProps {
  data?: StockInfoData | null;
  onFlip?: () => void;
}

function StockInfoCard({ data, onFlip }: StockInfoCardProps) {
  // 데이터 없음 - 전체 Empty State
  if (!data) {
    return (
      <div
        className="stock-info-card"
        style={{
          width: '345px',
          margin: '0 auto',
          borderRadius: '20px',
          boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05)',
          border: 'solid 1px #c2c7fc',
          overflow: 'hidden',
          minHeight: '420px',
        }}
      >
        <EmptyView message="등록된 정보가 없습니다" minHeight="420px" />
      </div>
    );
  }

  // 부분 데이터 체크
  const hasBasicInfo = data.ticker && data.index;
  const hasDescription = data.description && data.description.length > 0;

  return (
    <div
      className="stock-info-card"
      style={{
        width: '345px',
        margin: '0 auto',
        borderRadius: '20px',
        boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05)',
        border: 'solid 1px #c2c7fc',
        overflow: 'hidden',
        minHeight: '420px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ========== 상단 섹션 (정보) ========== */}
      <div
        className="stock-info-top"
        style={{
          padding: '11px 12px 11px 21px',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {hasBasicInfo ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* 종목 이름 */}
            <span
              style={{
                fontFamily: 'Pretendard',
                fontSize: '14px',
                fontWeight: 'bold',
                lineHeight: 1.57,
                letterSpacing: '-0.14px',
                color: '#6b6b6b',
              }}
            >
              {data.index}
            </span>

            {/* 회사 정보 박스 */}
            {data.company && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '1px 6px',
                  borderRadius: '4px',
                  border: 'solid 0.5px #c6c6c6',
                  backgroundColor: '#f5f5f5',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Pretendard',
                    fontSize: '12px',
                    fontWeight: 500,
                    lineHeight: 1.5,
                    letterSpacing: '-0.12px',
                    color: '#6b6b6b',
                  }}
                >
                  {data.company}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div
            className="placeholder-box"
            style={{
              padding: '8px 16px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
            }}
          >
            <span
              style={{
                fontFamily: 'Pretendard',
                fontSize: '12px',
                color: '#a9a9a9',
              }}
            >
              정보를 불러오는 중입니다
            </span>
          </div>
        )}

        {/* 카드 뒤집기 버튼 */}
        <button
          onClick={onFlip}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: '#e8e8e8',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(-90deg)',
          }}
          title="차트 보기"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"
              stroke="#8d8d8d"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* ========== 하단 섹션 (상세 설명) ========== */}
      <div
        className="stock-info-bottom"
        style={{
          flex: 1,
          padding: '24px 22px 30px 22px',
          background: 'linear-gradient(to bottom, #FFFFFF 0%, #E8EAFF 30%, #c2c7fc 100%)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 타이틀 */}
        {data.title ? (
          <h3
            style={{
              fontFamily: 'Pretendard',
              fontSize: '24px',
              fontWeight: 'bold',
              lineHeight: 1.5,
              letterSpacing: '-0.24px',
              color: '#252525',
              margin: '0 0 24px 0',
            }}
          >
            {data.title}
          </h3>
        ) : (
          <div
            className="placeholder-box"
            style={{
              height: '36px',
              backgroundColor: 'rgba(255,255,255,0.5)',
              borderRadius: '8px',
              marginBottom: '24px',
            }}
          />
        )}

        {/* 설명 본문 */}
        {hasDescription ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {data.description!.map((text, index) => (
              <p
                key={index}
                style={{
                  fontFamily: 'Pretendard',
                  fontSize: '14px',
                  fontWeight: 500,
                  lineHeight: 1.57,
                  letterSpacing: '-0.14px',
                  textAlign: 'center',
                  color: '#252525',
                  margin: '0',
                }}
              >
                {text}
              </p>
            ))}
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <p
              className="empty-text"
              style={{
                fontFamily: 'Pretendard',
                fontSize: '14px',
                color: '#a9a9a9',
                textAlign: 'center',
              }}
            >
              등록된 설명이 없습니다
            </p>
          </div>
        )}

        {/* 예상 투자금 (있을 경우) */}
        {data.expectedAmount !== undefined && (
          <div
            style={{
              marginTop: '20px',
              padding: '12px 16px',
              backgroundColor: 'rgba(255,255,255,0.7)',
              borderRadius: '12px',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '12px',
                color: '#a9a9a9',
                margin: '0 0 4px 0',
              }}
            >
              예상 투자금
            </p>
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#252525',
                margin: '0',
              }}
            >
              {data.expectedAmount.toLocaleString()}원
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StockInfoCard;
