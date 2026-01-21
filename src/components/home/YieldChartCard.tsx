import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from 'recharts';
import EmptyView from './EmptyView';

// 차트 데이터 타입
export interface YieldDataPoint {
  date: string;
  value: number;
}

export interface YieldAnalysis {
  averageYield?: number;
  maxIncrease?: number;
  maxDecrease?: number;
  period?: string;
}

interface YieldChartCardProps {
  data?: YieldDataPoint[] | null;
  analysis?: YieldAnalysis | null;
  title?: string;
}

function YieldChartCard({
  data,
  analysis,
  title = '수익률 분석'
}: YieldChartCardProps) {
  // 데이터 없음 - 전체 Empty State
  if (!data) {
    return (
      <div
        className="yield-chart-card"
        style={{
          width: '345px',
          margin: '0 auto',
          borderRadius: '20px',
          boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05)',
          border: 'solid 1px #e0e0e0',
          overflow: 'hidden',
          minHeight: '380px',
          backgroundColor: '#FFFFFF',
        }}
      >
        <EmptyView message="수익률 분석 데이터가 존재하지 않습니다" minHeight="380px" />
      </div>
    );
  }

  // 빈 배열 체크
  const hasChartData = data.length > 0;
  const hasAnalysis = analysis && (
    analysis.averageYield !== undefined ||
    analysis.maxIncrease !== undefined ||
    analysis.maxDecrease !== undefined
  );

  return (
    <div
      className="yield-chart-card"
      style={{
        width: '345px',
        margin: '0 auto',
        borderRadius: '20px',
        boxShadow: '0 0 20px 0 rgba(0, 0, 0, 0.05)',
        border: 'solid 1px #e0e0e0',
        overflow: 'hidden',
        minHeight: '380px',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* 차트 영역 */}
      <div
        className="chart-container"
        style={{
          width: '100%',
          height: '180px',
          padding: '16px',
          boxSizing: 'border-box',
        }}
      >
        {hasChartData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e0e0e0"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#a9a9a9' }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#a9a9a9' }}
                tickFormatter={(value) => `${value}%`}
              />
              <ReferenceLine y={0} stroke="#c0c0c0" strokeDasharray="3 3" />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#545fe8"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#545fe8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          // 빈 차트 - 격자 배경만 표시
          <div
            className="empty-chart"
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#FAFAFA',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: `
                linear-gradient(to right, #e0e0e0 1px, transparent 1px),
                linear-gradient(to bottom, #e0e0e0 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
            }}
          >
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '12px',
                color: '#a9a9a9',
                backgroundColor: 'rgba(255,255,255,0.9)',
                padding: '8px 16px',
                borderRadius: '4px',
              }}
            >
              차트 데이터가 없습니다
            </p>
          </div>
        )}
      </div>

      {/* 분석 결과 영역 */}
      <div
        className="analysis-container"
        style={{
          padding: '0 16px 20px 16px',
        }}
      >
        {/* 평균 수익률 */}
        {hasAnalysis && analysis?.averageYield !== undefined ? (
          <p
            style={{
              fontFamily: 'Pretendard',
              fontSize: '18px',
              fontWeight: 'bold',
              lineHeight: 1.56,
              letterSpacing: '-0.18px',
              textAlign: 'center',
              color: '#252525',
              margin: '0 0 16px 0',
            }}
          >
            평균적으로{' '}
            <span style={{ color: analysis.averageYield >= 0 ? '#22c55e' : '#ef4444' }}>
              {analysis.averageYield >= 0 ? '+' : ''}{analysis.averageYield}%
            </span>
            {' '}수익률이에요
          </p>
        ) : (
          <div
            className="placeholder-box"
            style={{
              height: '28px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              marginBottom: '16px',
            }}
          />
        )}

        {/* 구분선 */}
        <div
          className="divider"
          style={{
            width: '100%',
            height: '0.5px',
            backgroundColor: '#c0c0c0',
            margin: '0 0 16px 0',
          }}
        />

        {/* 최대 상승/하락 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
          }}
        >
          {/* 최대 상승 */}
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '12px',
                fontWeight: 500,
                lineHeight: 1.5,
                letterSpacing: '-0.12px',
                color: '#a9a9a9',
                margin: '0 0 8px 0',
              }}
            >
              최대 상승시
            </p>
            {hasAnalysis && analysis?.maxIncrease !== undefined ? (
              <p
                style={{
                  fontFamily: 'Pretendard',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  lineHeight: 1.5,
                  letterSpacing: '-0.16px',
                  color: '#22c55e',
                  margin: '0',
                }}
              >
                +{analysis.maxIncrease}%
              </p>
            ) : (
              <p
                style={{
                  fontFamily: 'Pretendard',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#515151',
                  margin: '0',
                }}
              >
                --%
              </p>
            )}
          </div>

          {/* 세로 구분선 */}
          <div
            style={{
              width: '1px',
              height: '40px',
              backgroundColor: '#e0e0e0',
            }}
          />

          {/* 최대 하락 */}
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'Pretendard',
                fontSize: '12px',
                fontWeight: 500,
                lineHeight: 1.5,
                letterSpacing: '-0.12px',
                color: '#a9a9a9',
                margin: '0 0 8px 0',
              }}
            >
              최대 하락시
            </p>
            {hasAnalysis && analysis?.maxDecrease !== undefined ? (
              <p
                style={{
                  fontFamily: 'Pretendard',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  lineHeight: 1.5,
                  letterSpacing: '-0.16px',
                  color: '#ef4444',
                  margin: '0',
                }}
              >
                {analysis.maxDecrease}%
              </p>
            ) : (
              <p
                style={{
                  fontFamily: 'Pretendard',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#515151',
                  margin: '0',
                }}
              >
                --%
              </p>
            )}
          </div>
        </div>

        {/* 기간 정보 (있을 경우) */}
        {analysis?.period && (
          <p
            style={{
              fontFamily: 'Pretendard',
              fontSize: '11px',
              color: '#a9a9a9',
              textAlign: 'center',
              marginTop: '16px',
            }}
          >
            * {analysis.period} 기준
          </p>
        )}
      </div>
    </div>
  );
}

export default YieldChartCard;
