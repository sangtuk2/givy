import { useState, useEffect } from 'react';
import { SplashScreen, OnboardingScreen } from './screens/onboarding';
import { LoginScreen, EmailLoginScreen, SignupNameScreen, SignupEmailPasswordScreen } from './screens/auth';
import { PersonalityTestIntroScreen, PersonalityTestQuestionScreen, PersonalityTestAnalyzingScreen, PersonalityTestResultScreen } from './screens/personality';
import { HomeScreen, StockDetailScreen } from './screens/home';

/**
 * App 메인 애플리케이션 컴포넌트
 * 앱 진입 로직:
 * 1. 스플래시 화면 표시 (2초)
 * 2. Fade-out 효과와 함께 온보딩 화면으로 전환
 * 3. 온보딩 완료 후 로그인 화면으로 이동
 */
function App() {
  // localStorage에서 현재 화면 가져오기
  const getCurrentScreen = () => {
    const savedScreen = localStorage.getItem('currentScreen');
    return savedScreen || 'splash';
  };

  const initialScreen = getCurrentScreen();

  const [showSplash, setShowSplash] = useState(initialScreen === 'splash');
  const [showOnboarding, setShowOnboarding] = useState(initialScreen === 'onboarding');
  const [showLogin, setShowLogin] = useState(initialScreen === 'login');
  const [showEmailLogin, setShowEmailLogin] = useState(initialScreen === 'emailLogin');
  const [showSignupName, setShowSignupName] = useState(initialScreen === 'signupName');
  const [showSignupEmailPassword, setShowSignupEmailPassword] = useState(initialScreen === 'signupEmailPassword');
  const [showPersonalityTestIntro, setShowPersonalityTestIntro] = useState(initialScreen === 'personalityTestIntro');
  const [showPersonalityTestQuestion, setShowPersonalityTestQuestion] = useState(initialScreen === 'personalityTestQuestion');
  const [showPersonalityTestAnalyzing, setShowPersonalityTestAnalyzing] = useState(initialScreen === 'personalityTestAnalyzing');
  const [showPersonalityTestResult, setShowPersonalityTestResult] = useState(initialScreen === 'personalityTestResult');
  const [showHome, setShowHome] = useState(initialScreen === 'home');
  const [showStockDetail, setShowStockDetail] = useState(initialScreen === 'stockDetail');
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // 스플래시 화면일 때만 자동 전환
    if (initialScreen === 'splash') {
      // 2초 후 Fade-out 시작
      const fadeTimer = setTimeout(() => {
        setFadeOut(true);
      }, 2000);

      // 2.5초 후 스플래시 숨기고 온보딩 표시
      const transitionTimer = setTimeout(() => {
        setShowSplash(false);
        setShowOnboarding(true);
        localStorage.setItem('currentScreen', 'onboarding');
      }, 2500);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(transitionTimer);
      };
    }
  }, [initialScreen]);

  const handleOnboardingComplete = () => {
    // 온보딩 완료 후 로그인 화면으로 이동
    setShowOnboarding(false);
    setShowLogin(true);
    localStorage.setItem('currentScreen', 'login');
    console.log('온보딩 완료! 로그인 화면으로 이동합니다.');
  };

  const handleEmailLogin = () => {
    console.log('이메일 로그인 클릭');
    setShowLogin(false);
    setShowEmailLogin(true);
    localStorage.setItem('currentScreen', 'emailLogin');
  };

  const handleSocialLogin = (provider: 'kakao' | 'google' | 'apple') => {
    console.log(`${provider} 소셜 로그인 성공`);
    // 로그인 성공 시 시간 저장
    localStorage.setItem('lastLoginTime', new Date().toISOString());
    localStorage.removeItem('lastLogoutTime');
    // 로그인 성공 후 성향 테스트 화면으로 이동
    setShowLogin(false);
    setShowEmailLogin(false);
    setShowPersonalityTestIntro(true);
    localStorage.setItem('currentScreen', 'personalityTestIntro');
  };

  const handleSignup = () => {
    console.log('회원가입 클릭');
    setShowLogin(false);
    setShowEmailLogin(false);
    setShowSignupName(true);
    localStorage.setItem('currentScreen', 'signupName');
  };

  const handleEmailLoginBack = () => {
    setShowEmailLogin(false);
    setShowLogin(true);
    localStorage.setItem('currentScreen', 'login');
  };

  const handleEmailLoginSubmit = (email: string, password: string) => {
    console.log('이메일 로그인 성공:', { email, password });
    // 로그인 성공 시 시간 저장
    localStorage.setItem('lastLoginTime', new Date().toISOString());
    localStorage.removeItem('lastLogoutTime');
    // 로그인 성공 후 성향 테스트 화면으로 이동
    setShowEmailLogin(false);
    setShowLogin(false);
    setShowPersonalityTestIntro(true);
    localStorage.setItem('currentScreen', 'personalityTestIntro');
  };

  const handleFindAccount = () => {
    console.log('아이디/비밀번호 찾기 클릭');
    // TODO: 계정 찾기 화면으로 이동
  };

  const handleSignupNameBack = () => {
    setShowSignupName(false);
    setShowLogin(true);
    localStorage.setItem('currentScreen', 'login');
  };

  const handleSignupNameNext = (name: string) => {
    console.log('입력한 이름:', name);
    setShowSignupName(false);
    setShowSignupEmailPassword(true);
    localStorage.setItem('currentScreen', 'signupEmailPassword');
  };

  const handleSignupEmailPasswordBack = () => {
    setShowSignupEmailPassword(false);
    setShowSignupName(true);
    localStorage.setItem('currentScreen', 'signupName');
  };

  const handleSignupEmailPasswordNext = (email: string, password: string) => {
    console.log('입력한 이메일/비밀번호:', { email, password });
    setShowSignupEmailPassword(false);
    setShowPersonalityTestIntro(true);
    localStorage.setItem('currentScreen', 'personalityTestIntro');
  };

  const handlePersonalityTestIntroBack = () => {
    setShowPersonalityTestIntro(false);
    // 회원가입에서 왔는지 로그인에서 왔는지 확인
    // 임시로 로그인 화면으로 이동 (나중에 이전 화면 추적 로직 추가 가능)
    setShowLogin(true);
    localStorage.setItem('currentScreen', 'login');
  };

  const handlePersonalityTestStart = () => {
    console.log('성향 테스트 시작');
    setShowPersonalityTestIntro(false);
    setShowPersonalityTestQuestion(true);
    localStorage.setItem('currentScreen', 'personalityTestQuestion');
  };

  const handlePersonalityTestQuestionBack = () => {
    setShowPersonalityTestQuestion(false);
    setShowPersonalityTestIntro(true);
    localStorage.setItem('currentScreen', 'personalityTestIntro');
  };

  const handlePersonalityTestComplete = (answers: Record<number, string>) => {
    console.log('성향 테스트 완료:', answers);
    setShowPersonalityTestQuestion(false);
    setShowPersonalityTestAnalyzing(true);
    localStorage.setItem('currentScreen', 'personalityTestAnalyzing');
  };

  const handlePersonalityTestAnalyzingBack = () => {
    setShowPersonalityTestAnalyzing(false);
    setShowPersonalityTestQuestion(true);
    localStorage.setItem('currentScreen', 'personalityTestQuestion');
  };

  const handlePersonalityTestAnalyzingNext = () => {
    console.log('분석 완료, 결과 화면으로 이동');
    setShowPersonalityTestAnalyzing(false);
    setShowPersonalityTestResult(true);
    localStorage.setItem('currentScreen', 'personalityTestResult');
  };

  const handlePersonalityTestResultBack = () => {
    setShowPersonalityTestResult(false);
    setShowPersonalityTestAnalyzing(true);
    localStorage.setItem('currentScreen', 'personalityTestAnalyzing');
  };

  const handlePersonalityTestResultNext = () => {
    console.log('결과 확인 완료, 홈 화면으로 이동');
    setShowPersonalityTestResult(false);
    setShowHome(true);
    localStorage.setItem('currentScreen', 'home');
  };

  // 홈 화면 핸들러
  const handleCheckIn = () => {
    console.log('체크인 하기 클릭');
    setShowHome(false);
    setShowStockDetail(true);
    localStorage.setItem('currentScreen', 'stockDetail');
  };

  const handleSkipChallenge = () => {
    console.log('스타트 챌린지 건너뛰기 클릭');
    // TODO: 챌린지 건너뛰기 처리
  };

  const handleNotification = () => {
    console.log('알림 클릭');
    // TODO: 알림 화면으로 이동
  };

  const handleProfile = () => {
    console.log('프로필 클릭');
    // TODO: 설정 화면으로 이동
  };

  const handleTabChange = (tab: 'home' | 'guide' | 'settings') => {
    console.log(`탭 변경: ${tab}`);
    if (tab === 'home') {
      setShowStockDetail(false);
      setShowHome(true);
      localStorage.setItem('currentScreen', 'home');
    }
    // TODO: guide, settings 탭 처리
  };


  return (
    <>
      {/* 스플래시 화면 */}
      {showSplash && (
        <div
          className={`w-full h-screen transition-opacity duration-500 ${
            fadeOut ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <SplashScreen />
        </div>
      )}

      {/* 온보딩 화면 */}
      {showOnboarding && (
        <div className="w-full h-screen animate-fadeIn">
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        </div>
      )}

      {/* 로그인 화면 */}
      {showLogin && (
        <div className="w-full h-screen animate-fadeIn">
          <LoginScreen
            onEmailLogin={handleEmailLogin}
            onSocialLogin={handleSocialLogin}
            onSignup={handleSignup}
          />
        </div>
      )}

      {/* 이메일 로그인 화면 */}
      {showEmailLogin && (
        <div className="w-full h-screen animate-fadeIn">
          <EmailLoginScreen
            onBack={handleEmailLoginBack}
            onLogin={handleEmailLoginSubmit}
            onSocialLogin={handleSocialLogin}
            onFindAccount={handleFindAccount}
            onSignup={handleSignup}
          />
        </div>
      )}

      {/* 회원가입 이름 입력 화면 */}
      {showSignupName && (
        <div className="w-full h-screen animate-fadeIn">
          <SignupNameScreen
            onBack={handleSignupNameBack}
            onNext={handleSignupNameNext}
          />
        </div>
      )}

      {/* 회원가입 이메일/비밀번호 설정 화면 */}
      {showSignupEmailPassword && (
        <div className="w-full h-screen animate-fadeIn">
          <SignupEmailPasswordScreen
            onBack={handleSignupEmailPasswordBack}
            onNext={handleSignupEmailPasswordNext}
          />
        </div>
      )}

      {/* 성향 테스트 시작 화면 */}
      {showPersonalityTestIntro && (
        <div className="w-full h-screen animate-fadeIn">
          <PersonalityTestIntroScreen
            onBack={handlePersonalityTestIntroBack}
            onStart={handlePersonalityTestStart}
            userName="기비"
          />
        </div>
      )}

      {/* 성향 테스트 질문 화면 */}
      {showPersonalityTestQuestion && (
        <div className="w-full h-screen animate-fadeIn">
          <PersonalityTestQuestionScreen
            onBack={handlePersonalityTestQuestionBack}
            onComplete={handlePersonalityTestComplete}
          />
        </div>
      )}

      {/* 성향 테스트 분석 중 화면 */}
      {showPersonalityTestAnalyzing && (
        <div className="w-full h-screen animate-fadeIn">
          <PersonalityTestAnalyzingScreen
            onBack={handlePersonalityTestAnalyzingBack}
            onNext={handlePersonalityTestAnalyzingNext}
            userName="기비"
          />
        </div>
      )}

      {/* 성향 테스트 결과 화면 */}
      {showPersonalityTestResult && (
        <div className="w-full h-screen animate-fadeIn">
          <PersonalityTestResultScreen
            onBack={handlePersonalityTestResultBack}
            onNext={handlePersonalityTestResultNext}
            userName="기비"
          />
        </div>
      )}

      {/* 홈 화면 */}
      {showHome && (
        <div className="w-full h-screen animate-fadeIn">
          <HomeScreen
            onCheckIn={handleCheckIn}
            onSkipChallenge={handleSkipChallenge}
            onNotification={handleNotification}
            onProfile={handleProfile}
            onTabChange={handleTabChange}
            userName="기비"
          />
        </div>
      )}

      {/* 주식 상세 화면 */}
      {showStockDetail && (
        <div className="w-full h-screen animate-fadeIn">
          <StockDetailScreen
            onNotification={handleNotification}
            onProfile={handleProfile}
            onTabChange={handleTabChange}
            userName="기비"
          />
        </div>
      )}

      {/* Fade-in 애니메이션 정의 */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in;
        }
      `}</style>
    </>
  );
}

export default App;
