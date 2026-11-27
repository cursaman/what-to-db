import Link from "next/link";
import { CourseLogo } from "@/components/course-logo";
import { chapters } from "@/lib/course";

export default function Home() {
  return (
    <main className="home-page">
      <header className="home-header page-width">
        <CourseLogo />
        <nav aria-label="주요 메뉴">
          <a href="#course-outline">수업 안내</a>
          <Link href="/learn/database-basics">첫 수업</Link>
          <Link className="header-cta" href="/learn/signup">회원가입 실습 ↗</Link>
        </nav>
      </header>

      <section className="course-hero page-width">
        <div className="course-hero-copy">
          <span className="course-label">4주차 · 마지막 수업</span>
          <h1>만들면서 배우는<br /><em>데이터베이스.</em></h1>
          <p>
            어려운 설명부터 외우지 않아도 괜찮아요. Supabase로 회원가입을
            직접 만들면서 데이터가 어디로 가고, 어떻게 저장되는지 알아봅니다.
          </p>
          <div className="hero-actions">
            <Link className="primary-link" href="/learn/database-basics">
              첫 챕터 시작하기 <span aria-hidden="true">→</span>
            </Link>
            <span>총 4개 챕터 · 약 105분</span>
          </div>
        </div>

        <aside className="course-summary">
          <div className="summary-top">
            <span>오늘의 완성 목표</span>
            <strong>회원가입</strong>
          </div>
          <div className="summary-flow" aria-label="회원가입의 세 단계">
            <div><span>1</span><strong>입력</strong><small>폼에 작성해요</small></div>
            <i aria-hidden="true">→</i>
            <div><span>2</span><strong>확인</strong><small>정보를 확인해요</small></div>
            <i aria-hidden="true">→</i>
            <div><span>3</span><strong>저장</strong><small>사용자가 생겨요</small></div>
          </div>
          <p><span aria-hidden="true">✓</span> 코드를 처음 보는 분도 따라올 수 있어요.</p>
        </aside>
      </section>

      <section className="home-learning-goals page-width" aria-labelledby="learning-goals-title">
        <div>
          <span>이 수업을 마치면</span>
          <h2 id="learning-goals-title">회원가입이 저장되는 흐름을<br />내 말로 설명할 수 있어요.</h2>
        </div>
        <ul>
          <li><strong>01</strong><span>테이블·행·열과 CRUD를 구분해요.</span></li>
          <li><strong>02</strong><span>홈페이지와 Supabase를 연결하는 값을 찾아요.</span></li>
          <li><strong>03</strong><span>가입 요청과 결과 메시지가 뜻하는 바를 확인해요.</span></li>
        </ul>
      </section>

      <section className="course-outline page-width" id="course-outline">
        <div className="outline-heading">
          <div>
            <span>COURSE OUTLINE</span>
            <h2>한 단계씩 같이 해볼까요?</h2>
          </div>
          <p>각 챕터는 짧은 설명, 그림, 직접 확인하는 실습으로 구성되어 있어요.</p>
        </div>

        <div className="chapter-list">
          {chapters.map((chapter) => (
            <Link href={`/learn/${chapter.slug}`} key={chapter.slug}>
              <span className="chapter-number">{String(chapter.number).padStart(2, "0")}</span>
              <div><small>{chapter.duration}</small><h3>{chapter.title}</h3><p>{chapter.description}</p></div>
              <span className="chapter-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="before-start page-width">
        <div>
          <span>준비물</span>
          <h2>시작하기 전에 준비해주세요</h2>
        </div>
        <ul>
          <li><span>✓</span> 인터넷이 연결된 컴퓨터</li>
          <li><span>✓</span> GitHub와 Supabase 계정</li>
          <li><span>✓</span> 현재 what-to-db 프로젝트</li>
        </ul>
      </section>

      <footer className="home-footer page-width">
        <CourseLogo />
        <p>코덱스로 홈페이지 만들기 · 데이터베이스 입문</p>
      </footer>
    </main>
  );
}
