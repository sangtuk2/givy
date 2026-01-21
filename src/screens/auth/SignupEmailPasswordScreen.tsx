import { useState } from 'react';

/**
 * SignupEmailPasswordScreen - 회원가입 이메일/비밀번호 설정 화면
 * 로그인을 위한 이메일과 비밀번호를 설정하는 화면
 */

interface SignupEmailPasswordScreenProps {
  onBack?: () => void;
  onNext?: (email: string, password: string) => void;
}

function SignupEmailPasswordScreen({ onBack, onNext }: SignupEmailPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleNext = () => {
    if (!email.trim()) {
      alert('이메일을 입력해주세요.');
      return;
    }
    if (!password.trim()) {
      alert('비밀번호를 입력해주세요.');
      return;
    }
    if (password !== passwordConfirm) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    console.log('입력한 정보:', { email, password });
    onNext?.(email, password);
  };

  // 이메일 유효성 검사 (간단한 형식 체크)
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // 비밀번호 유효성 검사 (영문/숫자 포함 6자 이상)
  const isPasswordValid = password.length >= 6 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);

  // 비밀번호 확인 일치 여부
  const isPasswordMatch = passwordConfirm.length > 0 && password === passwordConfirm;

  // 모든 조건 충족 여부
  const isFormValid = isEmailValid && isPasswordValid && isPasswordMatch;

  return (
    <div
      className="w-full h-screen max-w-[402px] max-h-[874px] mx-auto relative overflow-hidden"
      style={{ backgroundColor: '#F5F5F5' }}
    >
      {/* 뒤로가기 버튼 */}
      <button
        onClick={onBack}
        style={{
          width: '24px',
          height: '24px',
          margin: '23px 124px 0 24px',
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

      {/* 메인 컨텐츠 */}
      <div style={{ paddingLeft: '24px', paddingRight: '24px', paddingTop: '96px' }}>
        {/* 제목 */}
        <h1
          style={{
            fontFamily: 'Pretendard',
            fontSize: '20px',
            fontWeight: 'bold',
            lineHeight: '1.6',
            letterSpacing: '-0.2px',
            textAlign: 'left',
            color: '#545FE8',
            marginBottom: '4px'
          }}
        >
          로그인을 위한
        </h1>
        <h1
          style={{
            fontFamily: 'Pretendard',
            fontSize: '20px',
            fontWeight: 'bold',
            lineHeight: '1.6',
            letterSpacing: '-0.2px',
            textAlign: 'left',
            color: '#545FE8',
            marginBottom: '40px'
          }}
        >
          이메일과 비밀번호를 설정해주세요
        </h1>

        {/* 이메일 입력 필드 */}
        <div
          style={{
            width: '345px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '18px 20px',
            borderRadius: '16px',
            border: 'solid 1px #C6C6C6',
            backgroundColor: '#F5F5F5',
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
              color: '#252525',
              backgroundColor: 'transparent'
            }}
          />
        </div>

        {/* 비밀번호 입력 필드 */}
        <div
          style={{
            width: '345px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '18px 20px',
            borderRadius: '16px',
            border: 'solid 1px #C6C6C6',
            backgroundColor: '#F5F5F5',
            marginBottom: '8px'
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
              color: '#252525',
              backgroundColor: 'transparent'
            }}
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              padding: 0,
              color: '#8D8D8D'
            }}
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>

        {/* 비밀번호 조건 안내 */}
        <p
          style={{
            fontFamily: 'Pretendard',
            fontSize: '12px',
            fontWeight: 'normal',
            lineHeight: '1.57',
            letterSpacing: '-0.12px',
            textAlign: 'left',
            color: '#7681FC',
            marginBottom: '16px',
            paddingLeft: '4px'
          }}
        >
          안전한 비밀번호를 입력해주세요. (영문/숫자 포함 6자 이상)
        </p>

        {/* 비밀번호 확인 입력 필드 */}
        <div
          style={{
            width: '345px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '18px 20px',
            borderRadius: '16px',
            border: 'solid 1px #C6C6C6',
            backgroundColor: '#F5F5F5'
          }}
        >
          <span style={{ fontSize: '20px' }}>🔒</span>
          <input
            type={showPasswordConfirm ? 'text' : 'password'}
            placeholder="비밀번호를 한번 더 입력해 주세요"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontFamily: 'Pretendard',
              fontSize: '14px',
              fontWeight: 'normal',
              lineHeight: '1.57',
              letterSpacing: '-0.14px',
              color: '#252525',
              backgroundColor: 'transparent'
            }}
          />
          <button
            onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              padding: 0,
              color: '#8D8D8D'
            }}
          >
            {showPasswordConfirm ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>

      {/* 다음으로 버튼 */}
      <button
        onClick={handleNext}
        disabled={!isFormValid}
        style={{
          position: 'absolute',
          bottom: '8px',
          left: '24px',
          width: '345px',
          height: '54px',
          borderRadius: '12px',
          backgroundColor: isFormValid ? '#545FE8' : '#DEE0FA',
          border: 'none',
          cursor: isFormValid ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <span
          style={{
            fontFamily: 'Pretendard',
            fontSize: '16px',
            fontWeight: 'bold',
            lineHeight: '1.5',
            letterSpacing: '-0.16px',
            textAlign: 'center',
            color: isFormValid ? '#FFFFFF' : '#A8A8A8'
          }}
        >
          다음으로
        </span>
      </button>
    </div>
  );
}

export default SignupEmailPasswordScreen;
