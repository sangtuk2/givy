/**
 * Logo - GIVY 로고 컴포넌트
 * example.css 스펙: width: 27.7px, height: 25.4px, background-color: #545fe8
 */

interface LogoProps {
  width?: string;
  height?: string;
}

function Logo({ width = '27.7px', height = '25.4px' }: LogoProps) {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#545FE8',
        borderRadius: '4px'
      }}
    >
      {/* TODO: SVG 로고로 교체 */}
    </div>
  );
}

export default Logo;
