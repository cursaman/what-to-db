import { SignupCard } from "@/components/signup-card";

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
        <div className="header-meta">
          <span className="live-dot" aria-hidden="true" />
          4주차 · 마지막 수업
        </div>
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
              <li>AUTH</li>
              <li>USER</li>
              <li>SESSION</li>
            </ul>
          </div>
        </div>

        <SignupCard />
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

      <section className="learn-section shell">
        <div className="learn-card primary">
          <span className="card-icon" aria-hidden="true">DB</span>
          <div>
            <span className="eyebrow">DATABASE</span>
            <h2>회원 한 명은 어디에 저장될까요?</h2>
            <p>
              폼에 입력한 이메일은 Supabase Auth로 전달됩니다. 오늘은 브라우저,
              인증 서버, 데이터베이스가 어떻게 이어지는지 눈으로 확인합니다.
            </p>
          </div>
        </div>
        <div className="learn-card quote-card">
          <p>“코드를 외우는 수업이 아니라,<br />흐름을 이해하는 수업.”</p>
          <span>what-to-db · beginner class</span>
        </div>
      </section>

      <footer className="site-footer shell">
        <span>what-to-db</span>
        <p>코덱스로 홈페이지 만들기 · 데이터베이스 입문</p>
      </footer>
    </main>
  );
}
