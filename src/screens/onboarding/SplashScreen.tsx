/**
 * Splash 스플래시 스크린 컴포넌트
 * 앱 시작 시 보여지는 초기 화면
 *
 * 디자인 스펙:
 * - 디바이스: iPhone 16 Pro (402 x 874px)
 * - 그리드: 4 Column, Gutter 12px, Margin 24px, Container 345px
 * - 배경색: #7681FC
 * - 텍스트: top 160px, left 24px, width 190px, height 250px
 * - 폰트: Pretendard 300, 40px, line-height 50px, letter-spacing -1%
 */
function Splash() {
  return (
    // 전체 화면 컨테이너 (iPhone 16 Pro 사이즈: 402 x 874px)
    <div className="w-full h-screen max-w-[402px] max-h-[874px] mx-auto bg-[#7681FC] flex flex-col text-white overflow-hidden relative">

      {/* 메인 텍스트 섹션 - margin: 101px 123px 295px 24px */}
      <div
        className="absolute top-[101px] left-[24px] w-[190px] h-[250px] text-white"
        style={{
          fontFamily: 'Pretendard',
          fontSize: '40px',
          fontWeight: 300,
          lineHeight: 1.25,
          letterSpacing: '-0.4px',
          textAlign: 'left'
        }}
      >
        <div>복잡함 없이</div>
        <div>시작하는</div>

        {/* 점선과 비행기 */}
        <div className="flex items-center gap-3 my-4 relative">
          <div
            className="flex-1 h-0"
            style={{ borderTop: '1px dashed rgba(194, 199, 252, 1)' }}
          ></div>
          <div className="text-2xl animate-bounce-slow rotate-[-45deg] -translate-y-1/2">
            ✈️
          </div>
        </div>

        <div>자산 형성의</div>
        <div>첫 걸음.</div>
      </div>

      {/* 하단 로고 섹션 - 왼쪽 하단 배치 */}
      <div className="absolute bottom-[34px] left-[24px]">
        {/* G 로고 아이콘 */}
        <div
          className="text-[48px] font-bold leading-none font-['Arial'] mb-1"
          style={{ color: 'rgba(194, 199, 252, 1)' }}
        >
          로고
        </div>
        {/* GIVY 텍스트 */}
        <div
          className="font-['Pretendard'] font-extrabold text-[20px] leading-[100%] tracking-[0%]"
          style={{ color: 'rgba(194, 199, 252, 1)' }}
        >
          GIVY
        </div>
      </div>

      {/* 커스텀 애니메이션을 위한 스타일 태그 */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: rotate(-45deg) translateY(0px);
          }
          50% {
            transform: rotate(-45deg) translateY(-5px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}

export default Splash;
