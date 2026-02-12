import React, { useState } from 'react';
import './SignUpProcess.css';
import SignInProcess from './SignInProcess'; 
import OthersDokbaek from './OthersDokbaek';
import MyPage from './MyPage'; 
import MyDokbaek from './MyDokbaek';
import OtherReviews from './OtherReviews';
import BookRecommend from './BookRecommend';
import BookDetail from './BookDetail';

const SignUpProcess = ({ isLoggedIn, onAuthSuccess, onLogout }) => {
  const [viewMode, setViewMode] = useState(0); 
  
  const [formData, setFormData] = useState({ 
    name: '', phone: '', nickname: '', id: '', pw: '', confirmPw: '', email: '' 
  });
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [isIdChecked, setIsIdChecked] = useState(false);

  const allGenres = [
    "공학", "자연과학", "소설", "유아/어린이/청소년", "의학", "인문/사회", "탐정소설",
    "인문", "철학", "고전", "로맨스", "사회풍자", "미술", "자기계발", "호러",
    "창작", "역사소설", "재테크", "디스토피아", "범죄소설", "행동과학", "인공지능"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'id') setIsIdChecked(false);
  };

  const handleIdCheck = () => {
    if (!formData.id) return alert("아이디를 입력해주세요.");
    setIsIdChecked(true);
    alert("사용 가능한 아이디입니다.");
  };

  const isPwMismatch = formData.confirmPw.length > 0 && formData.pw !== formData.confirmPw;

  const toggleGenre = (genre) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  if (viewMode === 3) {
    return (
      <SignInProcess 
        onLoginSuccess={() => { 
          alert("로그인 성공"); 
          onAuthSuccess(); 
          setViewMode(0);
        }}
        onGoSignUp={() => setViewMode(1)}
        onGoHome={() => setViewMode(0)}
      />
    );
  }

  return (
    <div className="absolute-viewport">
      {/* 좌측 초록색 배경 섹션 */}
      <div className="side-bg-green"></div>
      
      <div className="fixed-content-wrapper">
        <div className="left-fixed-section">
          {/* 로고 영역 */}
          <div className="logo-box" onClick={() => setViewMode(0)} style={{cursor:'pointer'}}>
            <img src="/image-Photoroom.png" alt="독백 로고" className="logo-image" />
          </div>
          
          {/* 홈(0), 마이페이지(4), 다른독백들(5), 나의독백(6)일 때 사이드바 메뉴 표시 */}
          {(viewMode === 0 || viewMode === 4 || viewMode === 5 || viewMode === 6 || viewMode === 7 || viewMode === 8 || viewMode === 9) && (
            <>
              <nav className="side-nav-menu">
                {/* 나의 독백 클릭 시 viewMode 6으로 이동 */}
                <p onClick={() => setViewMode(6)} style={{cursor:'pointer', fontWeight: viewMode === 6 ? 'bold' : 'normal'}}>나의 독백</p>
                <p onClick={() => setViewMode(5)} style={{cursor:'pointer', fontWeight: viewMode === 5 ? 'bold' : 'normal'}}>다른 독백들</p>
                <p onClick={() => setViewMode(7)} style={{cursor:'pointer', fontWeight: viewMode === 7 ? 'bold' : 'normal'}}>나의 책추천</p>
                <p onClick={() => setViewMode(4)} style={{cursor:'pointer', fontWeight: viewMode === 4 ? 'bold' : 'normal'}}>마이페이지</p>
                <p onClick={() => setViewMode(8)} style={{cursor:'pointer', fontWeight: viewMode === 8 ? 'bold' : 'normal'}}>취향 더하기</p>
              </nav>
              <div className="side-auth-area">
                {isLoggedIn ? (
                  <button className="side-auth-link-text" onClick={onLogout}>로그아웃</button>
                ) : (
                  <>
                    <button className="side-auth-link-text" onClick={() => setViewMode(1)}>회원가입</button>
                    <span className="auth-divider">/</span>
                    <button className="side-auth-link-text" onClick={() => setViewMode(3)}>로그인</button>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        <div className="right-fixed-section">
          {/* [0] 홈 화면 */}
          {viewMode === 0 && (
            <div className="home-screen-content">
              <div className="home-book-slider">
                <div className="b-card side" onClick={() => setViewMode(9)} style={{cursor:'pointer'}}>자유의 날개</div>
                <div className="b-card center" onClick={() => setViewMode(9)} style={{cursor:'pointer'}}>여름을 한 입 베어 물었더니</div>
                <div className="b-card side" onClick={() => setViewMode(9)} style={{cursor:'pointer'}}>시창작론</div>
              </div>
              <div className="home-bottom-reviews">
                <h3>다른 독백들</h3>
                <div className="review-grid-home">
                  <div className="r-box" onClick={() => setViewMode(5)} style={{cursor:'pointer'}}>
                    <h4>회색인간</h4>
                    <p>담담한 문장이지만 강렬한 메시지...</p>
                  </div>
                  <div className="r-box" onClick={() => setViewMode(5)} style={{cursor:'pointer'}}>
                    <h4>총,균,쇠</h4>
                    <p>인류 문명의 흐름을 꿰뚫는 통찰...</p>
                  </div>
                  <div className="r-box" onClick={() => setViewMode(5)} style={{cursor:'pointer'}}>
                    <h4>메타버스</h4>
                    <p>가상과 현실의 경계가 무너지는 세상...</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* [9] 책 상세 화면 추가 */}
          {viewMode === 9 && (
            <BookDetail 
              onBack={() => setViewMode(0)} // 뒤로가기 시 홈(0번)으로 이동
              onOpenReview={() => setViewMode(5)} // 리뷰 클릭 시 상세 독백(5번)으로 이동
            />
          )}

          {/* [4] 마이페이지 */}
          {viewMode === 4 && <MyPage onGoHome={() => setViewMode(0)} />}

          {/* [5] 다른 독백 상세보기 */}
          {viewMode === 5 && (
            <OthersDokbaek 
              onGoMyDokbaek={() => setViewMode(6)} 
              onGoSignUp={() => setViewMode(0)} 
              onOpenBook={() => alert("책 상세 정보를 불러옵니다.")}
            />
          )}

          {/* [7] 나의 책추천 화면 (OtherReviews 활용) */}
          {viewMode === 7 && (
            <OtherReviews 
              onGoMyDokbaek={() => setViewMode(6)} 
              onGoSignUp={() => setViewMode(0)} 
              onOpenOthersDokbaek={() => alert("상세 정보를 불러옵니다.")} 
              onOpenBookDetail={() => alert("책 상세 정보를 불러옵니다.")}
              onLogout={onLogout}
            />
          )}

          {/* [6] 나의 독백 작성 화면 추가 */}
          {viewMode === 6 && (
            <MyDokbaek onFinish={() => setViewMode(0)} />
          )}

          {/* [8] BookRecommend 화면 추가 */}
          {viewMode === 8 && (
            <BookRecommend 
              onGoMyDokbaek={() => setViewMode(6)} 
              onGoSignUp={() => setViewMode(0)} 
              onOpenBookDetail={() => alert("책 상세 정보를 불러옵니다.")}
            />
          )}

          {/* [1] 회원가입 1단계: 정보 입력 */}
          {viewMode === 1 && (
            <div className="auth-full-container">
              <h1 className="main-title-top">회원가입</h1>
              <div className="bottom-sticky-area">
                <form onSubmit={(e) => {
                  e.preventDefault();
                  if(!isIdChecked) return alert("중복확인을 해주세요.");
                  if(isPwMismatch) return alert("비밀번호가 다릅니다.");
                  setViewMode(2);
                }} noValidate>
                  <div className="input-row">
                    <div className="input-group half"><input type="text" name="name" placeholder="이름" onChange={handleChange} /></div>
                    <div className="input-group half"><input type="text" name="phone" placeholder="전화번호" onChange={handleChange} /></div>
                  </div>
                  <div className="input-group">
                    <input type="text" name="nickname" placeholder="닉네임" onChange={handleChange} />
                  </div>
                  <div className="input-group">
                    <input type="text" name="id" placeholder="아이디" onChange={handleChange} />
                    <button type="button" className={`check-btn ${isIdChecked ? 'ok' : ''}`} onClick={handleIdCheck}>
                      {isIdChecked ? "확인됨" : "중복확인"}
                    </button>
                  </div>
                  <div className="input-group"><input type="password" name="pw" placeholder="비밀번호" onChange={handleChange} /></div>
                  <div className="input-group">
                    <input 
                      type="password" 
                      name="confirmPw" 
                      placeholder="비밀번호 확인" 
                      onChange={handleChange} 
                      className={isPwMismatch ? "error" : ""} 
                    />
                  </div>
                  <div className="input-group"><input type="text" name="email" placeholder="이메일" onChange={handleChange} /></div>
                  <div className="kakao-wrap"><button type="button" className="kakao-btn">● 카카오톡 로그인</button></div>
                  <div className="next-btn-area"><button type="submit" className="next-btn">다음</button></div>
                </form>
              </div>
            </div>
          )}

          {/* [2] 회원가입 2단계: 장르 선택 */}
          {viewMode === 2 && (
            <div className="genre-box">
              <div className="genre-header">
                <h2>장르 선택</h2>
                <p>읽어보거나, 관심이 가는 책을 선택해주세요</p>
              </div>
              <div className="genre-grid">
                {allGenres.slice(0, 15).map(g => (
                  <button key={g} className={`genre-pill ${selectedGenres.includes(g) ? 'selected' : ''}`} onClick={() => toggleGenre(g)}>{g}</button>
                ))}
              </div>
              <div className="book-preview">
                <div className="book-card"><div className="book-cover color1"></div><p>오만과 편견</p></div>
                <div className="book-card"><div className="book-cover color2"></div><p>어린 왕자</p></div>
                <div className="book-card"><div className="book-cover color3"></div><p>1984</p></div>
                <div className="book-card"><div className="book-cover color4"></div><p>군주론</p></div>
              </div>
              <div className="genre-grid">
                {allGenres.slice(15).map(g => (
                  <button key={g} className={`genre-pill ${selectedGenres.includes(g) ? 'selected' : ''}`} onClick={() => toggleGenre(g)}>{g}</button>
                ))}
              </div>
              <button className="finish-btn" onClick={() => {
                alert("회원가입 완료"); 
                onAuthSuccess(); 
                setViewMode(0);
              }}>회원가입</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUpProcess;