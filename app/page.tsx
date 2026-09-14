import { LearningContent } from "@/components/learning-content";

const curriculum = [
  { step: "01", title: "데이터 이해하기", description: "행과 열, 테이블의 구조를 배워요.", state: "done" },
  { step: "02", title: "Supabase 만나기", description: "클라우드 데이터베이스를 연결해요.", state: "done" },
  { step: "03", title: "회원가입 구현", description: "오늘 함께 완성할 실습이에요.", state: "active" },
  { step: "04", title: "데이터 확인", description: "대시보드에서 결과를 확인해요.", state: "next" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="what-to-db 홈">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>what-to-db</span>
        </a>
        <nav className="site-nav" aria-label="주요 메뉴">
          <a href="#basics">기초 개념</a>
          <a href="#practice">따라 하기</a>
          <a href="#try">직접 실습</a>
          <a href="#quiz">복습 퀴즈</a>
        </nav>
        <a className="header-cta" href="#basics">
          처음부터 배우기 <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <span className="week-label">WEEK 04 · 120 MIN</span>
          <h1>
            홈페이지를 만들며
            <br />
            배우는 <em>데이터베이스</em>
          </h1>
          <p className="hero-description">
            어려운 이론은 잠시 내려두고, Supabase로 직접 회원가입을 만들며
            데이터가 저장되고 연결되는 순간을 경험해보세요.
          </p>

          <div className="concept-strip" aria-label="오늘 배울 핵심 개념">
            <span>오늘의 핵심</span>
            <ul>
              <li>인증 · AUTH</li>
              <li>사용자 · USER</li>
              <li>로그인 상태 · SESSION</li>
            </ul>
          </div>
        </div>

        <aside className="beginner-card" aria-label="오늘 배울 내용 한눈에 보기">
          <span className="eyebrow">TODAY&apos;S GOAL</span>
          <h2>오늘은 이것 하나만<br />이해하면 성공이에요</h2>
          <p className="goal-sentence">
            <strong>회원가입</strong>은 입력한 정보를 확인한 뒤 데이터베이스에
            새로운 사용자를 저장하는 과정이에요.
          </p>
          <div className="mini-flow" aria-label="입력, 확인, 저장 순서">
            <div><span>1</span><strong>입력</strong><small>폼 작성</small></div>
            <i aria-hidden="true">→</i>
            <div><span>2</span><strong>확인</strong><small>가입 정보 확인</small></div>
            <i aria-hidden="true">→</i>
            <div><span>3</span><strong>저장</strong><small>사용자 생성</small></div>
          </div>
          <div className="beginner-promise">
            <span aria-hidden="true">✓</span>
            코드를 몰라도 괜찮아요. 한 단계씩 같이 살펴봐요.
          </div>
        </aside>
      </section>

      <section className="curriculum-section">
        <div className="shell curriculum-inner">
          <div className="section-heading">
            <span className="section-number">04</span>
            <div>
              <span className="eyebrow">TODAY&apos;S JOURNEY</span>
              <h2>120분 동안 이렇게 배워요</h2>
            </div>
          </div>

          <div className="timeline">
            {curriculum.map((item) => (
              <article className={`timeline-item ${item.state}`} key={item.step}>
                <div className="timeline-marker">
                  {item.state === "done" ? "✓" : item.step}
                </div>
                <div>
                  <span className="timeline-state">
                    {item.state === "done" ? "준비" : item.state === "active" ? "실습" : "확인"}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LearningContent />

      <footer className="site-footer shell">
        <span>what-to-db</span>
        <p>코덱스로 홈페이지 만들기 · 데이터베이스 입문</p>
      </footer>
    </main>
  );
}
