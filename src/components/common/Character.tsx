/**
 * Character - GIVY 캐릭터 컴포넌트
 * example.css 스펙에 따른 정확한 캐릭터 디자인
 *
 * 캐릭터 타입:
 * - yellow: 노랑 원형 (기본: 46.5px x 46.5px, gradient, rotated)
 * - green: 초록 직사각형 (기본: 23.7px x 44.1px)
 * - red: 빨강 직사각형 (기본: 26.4px x 39.7px)
 * - pink: 핑크 직사각형 (기본: 35.8px x 21.9px)
 *
 * @param type - 캐릭터 타입
 * @param width - 너비 (선택, 기본값은 타입별 example.css 크기)
 * @param height - 높이 (선택, 기본값은 타입별 example.css 크기)
 */

interface CharacterProps {
  type: 'yellow' | 'green' | 'red' | 'pink';
  width?: string;
  height?: string;
}

function Character({ type, width, height }: CharacterProps) {
  const getCharacterStyle = () => {
    const baseStyle = {
      width: width || getDefaultWidth(),
      height: height || getDefaultHeight()
    };

    switch (type) {
      case 'yellow':
        return {
          ...baseStyle,
          borderRadius: '50%',
          backgroundImage: 'linear-gradient(225deg, #ffa04d 75%, #ffce4d 25%)',
          transform: 'rotate(-315deg)'
        };
      case 'green':
        return {
          ...baseStyle,
          borderRadius: '1.6px',
          backgroundImage: 'linear-gradient(154deg, #48b86e 3%, #11903c 99%)'
        };
      case 'red':
        return {
          ...baseStyle,
          borderRadius: '2.4px',
          backgroundImage: 'linear-gradient(149deg, #f4593f 8%, #d42e21 97%)'
        };
      case 'pink':
        return {
          ...baseStyle,
          backgroundImage: 'linear-gradient(to bottom, #ffa8af, #ff939b)'
        };
      default:
        return baseStyle;
    }
  };

  const getDefaultWidth = () => {
    switch (type) {
      case 'yellow': return '46.5px';
      case 'green': return '23.7px';
      case 'red': return '26.4px';
      case 'pink': return '35.8px';
      default: return '50px';
    }
  };

  const getDefaultHeight = () => {
    switch (type) {
      case 'yellow': return '46.5px';
      case 'green': return '44.1px';
      case 'red': return '39.7px';
      case 'pink': return '21.9px';
      default: return '50px';
    }
  };

  return <div style={getCharacterStyle()} />;
}

export default Character;
