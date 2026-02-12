import React from 'react';
import './MyPage.css';

const MyPage = ({ onGoHome }) => {
  return (
    <div className="mypage-container">
      {/* 상단 헤더 영역 */}
      <header className="mypage-header">
        <div className="header-left">
          <span className="breadcrumb">마이페이지</span>
        </div>
        <div className="header-right">
          <span className="header-hint">내 정보 관리 및 활동 내역</span>
        </div>
      </header>

      {/* 메인 컨텐츠 영역 */}
      <main className="mypage-main">
        <section className="mypage-panel">
          <h1 className="mypage-title">마이페이지</h1>
          <p className="mypage-sub">나의 정보를 확인하고 수정할 수 있습니다.</p>

          <div className="mypage-content">
            {/* 왼쪽: 프로필 및 기본 정보 */}
            <div className="profile-section">
              <div className="profile-image-placeholder">
                <span className="user-icon">👤</span>
              </div>
              <button className="edit-img-btn">사진 변경</button>
            </div>

            {/* 오른쪽: 상세 정보 입력 폼 */}
            <div className="info-section">
              <div className="info-row">
                <label>닉네임</label>
                <input type="text" placeholder="닉네임을 입력하세요" defaultValue="byte" />
              </div>
              <div className="info-row">
                <label>이메일</label>
                <input type="email" placeholder="email@example.com" />
              </div>
              <div className="info-row">
                <label>한줄 소개</label>
                <textarea placeholder="나를 표현하는 한마디"></textarea>
              </div>
              
              {/* 버튼 영역 삭제됨 */}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MyPage;