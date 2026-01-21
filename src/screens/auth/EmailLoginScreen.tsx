import { useState } from 'react';
import { Logo, Character } from '../../components/common';

/**
 * EmailLoginScreen - 이메일 로그인 화면
 * LoginScreen에서 "이메일로 로그인" 버튼 클릭 시 표시
 */

interface EmailLoginScreenProps {
  onBack?: () => void;
  onLogin?: (email: string, password: string) => void;
  onSocialLogin?: (provider: 'kakao' | 'google' | 'apple') => void;
  onFindAccount?: () => void;
  onSignup?: () => void;
}

function EmailLoginScreen({
  onBack,
  onLogin,
  onSocialLogin,
  onFindAccount,
  onSignup
}: EmailLoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert('이메일과 비밀번호를 입력해주세요.');
      return;
    }
    console.log('로그인 시도:', { email, password, rememberMe });
    onLogin?.(email, password);
  };

  const handleSocialLogin = (provider: 'kakao' | 'google' | 'apple') => {
    console.log(`${provider} 소셜 로그인`);
    onSocialLogin?.(provider);
  };

  return (
    <div
      className="w-full h-screen max-w-[402px] max-h-[874px] mx-auto relative overflow-hidden"
      style={{ backgroundColor: '#F5F5F5' }}
    >
      {/* 상단 뒤로가기 버튼 - margin: 23px 130px 0 24px */}
      <button
        onClick={onBack}
        style={{
          width: '24px',
          height: '24px',
          margin: '23px 130px 0 24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          color: '#252525',
          padding: 0
        }}
      >
        ←
      </button>

      {/* 로고 + GIVY 텍스트 */}
      <div
        style={{
          marginTop: '100px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '16px'
        }}
      >
        {/* 로고 - width: 27.7px, height: 25.4px, margin: 0 4.5px 5.8px 0 */}
        <div style={{ marginRight: '4.5px', marginBottom: '5.8px' }}>
          <Logo />
        </div>

        {/* GIVY 텍스트 - font-size: 25.4px, font-weight: 800, margin: 1.2px 0 0 4.5px */}
        <div
          style={{
            fontFamily: 'Pretendard',
            fontSize: '25.4px',
            fontWeight: 800,
            color: '#545FE8',
            marginLeft: '4.5px',
            marginTop: '1.2px'
          }}
        >
          GIVY
        </div>
      </div>

      {/* 캐릭터 이미지들 - 노랑, 초록, 빨강, 핑크 */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: '8px',
          marginBottom: '40px',
          paddingLeft: '24px',
          paddingRight: '24px'
        }}
      >
        <Character type="yellow" width="70px" height="70px" />
        <Character type="green" width="35px" height="66px" />
        <Character type="red" width="40px" height="60px" />
        <Character type="pink" width="54px" height="33px" />
      </div>

      {/* 입력 폼 */}
      <div style={{ paddingLeft: '28.5px', paddingRight: '28.5px' }}>
        {/* 이메일 입력 - width: 345px, height: 60px */}
        <div
          style={{
            width: '345px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '18px 20px',
            borderRadius: '16px',
            border: 'solid 1px #e0e0e0',
            backgroundColor: '#fff',
            marginBottom: '12px'
          }}
        >
          <span style={{ fontSize: '20px' }}>✉️</span>
          <input
            type="email"
            placeholder="이메일을 입력해 주세요"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 'normal',
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              color: '#252525'
            }}
          />
        </div>

        {/* 비밀번호 입력 - width: 345px, height: 60px */}
        <div
          style={{
            width: '345px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '18px 20px',
            borderRadius: '16px',
            border: 'solid 1px #e0e0e0',
            backgroundColor: '#fff',
            marginBottom: '16px'
          }}
        >
          <span style={{ fontSize: '20px' }}>🔒</span>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="비밀번호를 입력해 주세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 'normal',
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              color: '#252525'
            }}
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{
              width: '16.3px',
              height: '14.3px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              padding: 0,
              color: '#8d8d8d'
            }}
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>

        {/* 아이디 저장 & 찾기 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px'
          }}
        >
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              color: '#8D8D8D'
            }}
          >
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{
                width: '20px',
                height: '20px',
                accentColor: '#7681FC',
                cursor: 'pointer'
              }}
            />
            아이디 저장
          </label>

          <button
            onClick={onFindAccount}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              textAlign: 'right',
              color: '#8D8D8D',
              textDecoration: 'underline',
              padding: 0
            }}
          >
            아이디/비밀번호 찾기
          </button>
        </div>
      </div>

      {/* 로그인 버튼 - width: 345px, height: 62px, margin: 60px 24px 35px, background-color: #545fe8 */}
      <button
        onClick={handleLogin}
        style={{
          width: '345px',
          height: '62px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '66px',
          backgroundColor: '#545FE8',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'Pretendard',
          fontSize: '16px',
          fontWeight: 'bold',
          color: 'white',
          margin: '60px 24px 35px'
        }}
      >
        로그인
      </button>

      {/* 소셜 로그인 버튼들 - width: 280px, height: 60px, margin: 35px 57px 38px 56px */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12.5px', margin: '35px 57px 38px 56px' }}>
        {/* 카카오톡 - width: 85px, height: 60px, border-radius: 16px */}
        <button
          onClick={() => handleSocialLogin('kakao')}
          style={{
            width: '85px',
            height: '60px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '16px',
            border: 'solid 1px #E0E0E0',
            backgroundColor: '#F5F5F5',
            cursor: 'pointer',
            padding: 0
          }}
        >
          {/* 카카오톡 아이콘 - 31.9px x 31.9px */}
          <div style={{ fontSize: '32px' }}>💬</div>
        </button>

        {/* Google */}
        <button
          onClick={() => handleSocialLogin('google')}
          style={{
            width: '85px',
            height: '60px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '16px',
            border: 'solid 1px #E0E0E0',
            backgroundColor: '#F5F5F5',
            cursor: 'pointer',
            padding: 0
          }}
        >
          {/* Google 아이콘 - 24px x 24px */}
          <span style={{ fontSize: '24px', fontWeight: 'bold' }}>G</span>
        </button>

        {/* Apple */}
        <button
          onClick={() => handleSocialLogin('apple')}
          style={{
            width: '85px',
            height: '60px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '16px',
            border: 'solid 1px #E0E0E0',
            backgroundColor: '#F5F5F5',
            cursor: 'pointer',
            padding: 0
          }}
        >
          {/* Apple 아이콘 - 20.2px x 24px */}
          <span style={{ fontSize: '24px' }}></span>
        </button>
      </div>

      {/* 회원가입 링크 */}
      <div style={{ textAlign: 'center' }}>
        <span
          style={{
            fontFamily: 'Pretendard',
            fontSize: '14px',
            fontWeight: 'normal',
            lineHeight: '1.57',
            letterSpacing: '-0.14px',
            color: '#A8A8A8'
          }}
        >
          아직 회원이 아니신가요?{' '}
        </span>
        <button
          onClick={onSignup}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <span
            style={{
              width: '48px',
              height: '22px',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              textAlign: 'left',
              color: '#6B6B6B',
              textDecoration: 'underline'
            }}
          >
            회원가입
          </span>
        </button>
      </div>
    </div>
  );
}

export default EmailLoginScreen;
