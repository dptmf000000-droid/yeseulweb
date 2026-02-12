import React, { useState } from 'react';
import SignUpProcess from './SignUpProcess';

function App() {
  // 로그인 상태 관리
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 회원가입 또는 로그인 성공 시 호출될 함수
  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
  };

  // 로그아웃 처리
  const handleLogout = () => {
    if (window.confirm("로그아웃 하시겠습니까?")) {
      setIsLoggedIn(false);
      alert("로그아웃 되었습니다.");
      // 상태 초기화를 위해 페이지 새로고침 (선택 사항)
      window.location.reload();
    }
  };

  return (
    <div className="App">
      {/* [에러 해결 포인트] 
        SignUpProcess 내부에서 onAuthSuccess()를 실행하므로, 
        반드시 props로 handleAuthSuccess 함수를 전달해야 합니다.
      */}
      <SignUpProcess 
        isLoggedIn={isLoggedIn} 
        onAuthSuccess={handleAuthSuccess} 
        onLogout={handleLogout} 
      />
    </div>
  );
}

export default App;