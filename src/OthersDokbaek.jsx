import React from "react";
import "./OthersDokbaek.css";

export default function OthersDokbaek({ onGoSignUp, onOpenBook }) {
  const handleExit = () => {
    alert("독백 보기를 종료합니다");
    if (typeof onGoSignUp === "function") onGoSignUp();
  };

  return (
    /* SignUpProcess의 right-fixed-section 내부에 표시됩니다 */
    <div className="od-sub-content">
      <main className="odMain">
        <section className="odPanel">
          {/* TOP TITLE */}
          <h1 className="odTitle">
            <span className="odTitleUser">byte</span>님의 독백
          </h1>

          {/* CONTENT ROW */}
          <div className="odRow">
            {/* BOOK COVER */}
            <div className="odCoverWrap">
              <div className="odCoverFrame">
                <img
                  className="odCoverImg"
                  src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=900&q=80"
                  alt="Clean Code 표지"
                />
              </div>
            </div>

            {/* BOOK INFO */}
            <div className="odInfo">
              <button
                type="button"
                className="odBookTitleBtn"
                onClick={() => typeof onOpenBook === "function" && onOpenBook()}
              >
                클린 코드
              </button>

              <div className="odRatingBlock">
                <div className="odLabel">마음에 남은 정도</div>
                <div className="odStars">
                  <span className="odStar on">★</span>
                  <span className="odStar on">★</span>
                  <span className="odStar on">★</span>
                  <span className="odStar">★</span>
                  <span className="odStar">★</span>
                </div>
              </div>
            </div>
          </div>

          {/* REVIEW BOX */}
          <div className="odReviewBox">
            <div className="odReviewText">
              오늘 아몬드를 읽으면서 마음이 꽤 오래 붙잡혀 있었다. 감정을 잘 느끼지 못하는 주인공의 시선으로 세상을 따라가다 보니, 평소에 내가 너무 당연하게 여겼던 감정 표현들이 사실은 굉장히 복잡하고 어려운 일이라는 생각이 들었다. 나는 감정이 많은 편이라고 생각했는데, 막상 “왜 그렇게 느끼는지”를 설명하려고 하면 잘 안 될 때가 많다는 것도 떠올랐다.

이 책은 사건 자체는 거칠고 아픈 장면도 있지만, 전체적으로는 “사람이 변할 수 있는가”에 대한 이야기처럼 느껴졌다. 감정을 잘 모르는 아이와 분노로 가득 찬 아이가 서로에게 영향을 주는 과정이 특히 인상 깊었다. 관계라는 게 꼭 따뜻한 말과 배려로만 만들어지는 게 아니라, 충돌과 불편함 속에서도 만들어질 수 있다는 점이 현실적으로 다가왔다.

읽는 동안 계속 들었던 생각은 — 감정이 많다고 해서 공감을 잘하는 것도 아니고, 감정이 둔하다고 해서 차가운 사람도 아니라는 거였다. 결국 중요한 건 감정의 양이 아니라, 상대를 이해하려는 방향성이라는 느낌. 나도 누군가를 판단할 때 “표현 방식”만 보고 단정하지 말아야겠다고 적어둔다.

문장이 어렵지 않아서 잘 읽히는데, 내용은 가볍지 않아서 덮고 나서도 여운이 남았다. 오늘은 괜히 주변 사람들 말투와 표정을 조금 더 자세히 보게 됐다. 감정은 보이는 것보다 훨씬 넓고 깊은 영역이라는 걸 다시 느낀 독서였다.

그리고 한편으로는 나 자신에 대해서도 조금 돌아보게 됐다. 나는 감정을 잘 느끼는 편이라고 생각했지만, 실제로는 불편한 감정이 올라오면 빨리 덮어두거나 “별거 아니야” 하고 넘겨버리는 경우가 많았던 것 같다. 아몬드를 통해 감정을 느끼는 능력도 연습과 경험으로 자란다는 느낌을 받았다. 공감도 타고나는 것만이 아니라, 계속 보려고 하고 들으려고 할 때 조금씩 넓어지는 것 같다. 그래서 당분간은 사람들의 말 뒤에 있는 마음을 한 번 더 생각해보는 연습을 해보고 싶다. 이 책은 이야기로 읽었지만, 결국 나에게는 태도에 대한 숙제처럼 남았다.오늘 아몬드를 읽으면서 마음이 꽤 오래 붙잡혀 있었다. 감정을 잘 느끼지 못하는 주인공의 시선으로 세상을 따라가다 보니, 평소에 내가 너무 당연하게 여겼던 감정 표현들이 사실은 굉장히 복잡하고 어려운 일이라는 생각이 들었다. 나는 감정이 많은 편이라고 생각했는데, 막상 “왜 그렇게 느끼는지”를 설명하려고 하면 잘 안 될 때가 많다는 것도 떠올랐다.

이 책은 사건 자체는 거칠고 아픈 장면도 있지만, 전체적으로는 “사람이 변할 수 있는가”에 대한 이야기처럼 느껴졌다. 감정을 잘 모르는 아이와 분노로 가득 찬 아이가 서로에게 영향을 주는 과정이 특히 인상 깊었다. 관계라는 게 꼭 따뜻한 말과 배려로만 만들어지는 게 아니라, 충돌과 불편함 속에서도 만들어질 수 있다는 점이 현실적으로 다가왔다.

읽는 동안 계속 들었던 생각은 — 감정이 많다고 해서 공감을 잘하는 것도 아니고, 감정이 둔하다고 해서 차가운 사람도 아니라는 거였다. 결국 중요한 건 감정의 양이 아니라, 상대를 이해하려는 방향성이라는 느낌. 나도 누군가를 판단할 때 “표현 방식”만 보고 단정하지 말아야겠다고 적어둔다.

문장이 어렵지 않아서 잘 읽히는데, 내용은 가볍지 않아서 덮고 나서도 여운이 남았다. 오늘은 괜히 주변 사람들 말투와 표정을 조금 더 자세히 보게 됐다. 감정은 보이는 것보다 훨씬 넓고 깊은 영역이라는 걸 다시 느낀 독서였다.

그리고 한편으로는 나 자신에 대해서도 조금 돌아보게 됐다. 나는 감정을 잘 느끼는 편이라고 생각했지만, 실제로는 불편한 감정이 올라오면 빨리 덮어두거나 “별거 아니야” 하고 넘겨버리는 경우가 많았던 것 같다. 아몬드를 통해 감정을 느끼는 능력도 연습과 경험으로 자란다는 느낌을 받았다. 공감도 타고나는 것만이 아니라, 계속 보려고 하고 들으려고 할 때 조금씩 넓어지는 것 같다. 그래서 당분간은 사람들의 말 뒤에 있는 마음을 한 번 더 생각해보는 연습을 해보고 싶다. 이 책은 이야기로 읽었지만, 결국 나에게는 태도에 대한 숙제처럼 남았다.
            </div>
          </div>

          {/* EXIT BUTTON */}
          <div className="odExitRow">
            <button type="button" className="odExitBtn" onClick={handleExit}>
              독백 종료
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}