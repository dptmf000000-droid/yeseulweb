import "./BookDetail.css";

// onBack: 목록이나 홈으로 돌아가는 함수
// onOpenReview: 리뷰 카드 클릭 시 상세 독백(5번)으로 이동하는 함수
export default function BookDetail({ onOpenReview, onBack }) {
  return (
    <div className="bookDetail-inline-container">
      {/* 뒤로 가기 버튼 */}
      <button className="bookDetail-back-btn" onClick={onBack}>
        ← 돌아가기
      </button>

      <div className="bookDetail-flex-wrapper">
        {/* 왼쪽 책 표지 */}
        <div className="bookDetail-cover">
          <img
            src=".b-card" /* 실제 경로에 맞춰 수정 필요 */
            alt="책 표지"
          />
        </div>

        {/* 오른쪽 내용 */}
        <div className="bookDetail-content">
          <div className="bookDetail-header">
            <h1>회색 인간</h1>
            <span className="author">김동식 작가</span>
          </div>

          <div className="stars">★★★★☆</div>

          <p className="bookDetail-desc">
            오늘의 한국소설에서 많은 이들의 공감을 얻었던 김동식의 소설집.
            작가는 인간의 어두운 면과 일상 속 균열을 짧고 강렬한 이야기로 풀어낸다.
          </p>

          <div className="divider" />

          <h2 className="section-title">이 책의 인기 독백</h2>

          {/* 리뷰 카드들 */}
          <div className="review-list">
            <div className="review-card" onClick={onOpenReview}>
              <p>
                담담한 문장인데도 마음을 파고드는 순간이 많았다.
                평범해 보이던 일상이 어느 순간 낯설고 무섭게 느껴졌다…
              </p>
              <span className="review-user">user dtpm***</span>
            </div>

            <div className="review-card" onClick={onOpenReview}>
              <p>
                짧은 이야기들이 모여 하나의 감정을 만든다.
                읽고 나면 나 자신을 돌아보게 되는 책이었다.
              </p>
              <span className="review-user">user ash</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}