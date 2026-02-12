import React, { useState } from 'react';
import './SignInProcess.css';

const SignInProcess = ({ onLoginSuccess, onGoSignUp, onGoHome }) => {
  const [loginData, setLoginData] = useState({ id: '', pw: '' });

  return (
    <div className="absolute-viewport">
      {/* 좌측 초록색 배경 섹션 */}
      <div className="side-bg-green"></div>
      
      <div className="fixed-content-wrapper">
        <div className="left-fixed-section">
          {/* 로고 영역 */}
          <div className="logo-box" onClick={onGoHome} style={{cursor:'pointer'}}>
            <img src="/image-Photoroom.png" alt="독백 로고" className="logo-image" />
          </div>
        </div>

        <div className="right-fixed-section">
          <div className="auth-full-container">
            {/* 텍스트 변경: Sign in -> 로그인 / 크기 조정은 CSS에서 수행 */}
            <h1 className="login-title-top">로그인</h1>
            
            <div className="login-form-area">
              <div className="login-input-group">
                <input 
                  type="text" 
                  placeholder="아이디" 
                  className="underline-input" 
                  onChange={(e)=>setLoginData({...loginData, id: e.target.value})} 
                />
              </div>
              <div className="login-input-group">
                <input 
                  type="password" 
                  placeholder="비밀번호" 
                  className="underline-input" 
                  onChange={(e)=>setLoginData({...loginData, pw: e.target.value})} 
                />
              </div>
              
              <div className="login-helper-links">
                <span onClick={() => alert('아이디 찾기')}>로그인 찾기</span>
                <span className="dot">/</span>
                <span onClick={() => alert('비밀번호 찾기')}>비밀번호 찾기</span>
                <span className="dot">/</span>
                <span onClick={onGoSignUp}>회원가입</span>
              </div>
              
              <div className="login-submit-area">
                <button className="login-main-btn" onClick={onLoginSuccess}>로그인</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInProcess;