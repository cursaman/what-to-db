import { QuizCard } from "@/components/quiz-card";
import { SignupCard } from "@/components/signup-card";

const signupCode = `const { data, error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { display_name: name },
  },
})`;

const clientCode = `import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)`;

const envCode = `NEXT_PUBLIC_SUPABASE_URL=https://프로젝트.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=공개키`;

const practiceSteps = [
  {
    number: "01",
    time: "15분",
    title: "Supabase 프로젝트 만들기",
    description: "새 프로젝트를 만들고 Authentication 메뉴에서 사용자 저장 공간을 확인합니다.",
    check: "프로젝트 대시보드가 열렸나요?",
  },
  {
    number: "02",
    time: "10분",
    title: "연결 정보 가져오기",
    description: "Project URL과 Publishable Key를 찾아 Next.js 환경변수에 넣습니다.",
    check: "service_role 키가 아닌지 확인했나요?",
  },
  {
    number: "03",
    time: "25분",
    title: "회원가입 코드 연결하기",
    description: "폼의 이메일과 비밀번호를 signUp 함수에 전달하고 응답을 기다립니다.",
    check: "버튼을 눌렀을 때 로딩 문구가 보이나요?",
  },
  {
    number: "04",
    time: "10분",
    title: "저장 결과 확인하기",
    description: "Supabase의 Authentication → Users에서 방금 생성한 사용자를 확인합니다.",
    check: "입력한 이메일이 사용자 목록에 있나요?",
  },
];

export function LearningContent() {
  return (
    <>
      <section className="lesson-section shell" id="basics">
        <SectionTitle
          number="01"
          eyebrow="DATABASE BASICS"
          title="데이터베이스, 이것만 알면 시작할 수 있어요"
          description="엑셀 표를 떠올리면 쉬워요. 정보를 정해진 칸에 차곡차곡 저장하고, 필요할 때 빠르게 찾는 공간입니다."
        />

        <div className="basics-grid">
          <article className="concept-card">
            <span className="concept-number">A</span>
            <h3>테이블</h3>
            <p>같은 종류의 데이터를 모아둔 표예요. 회원 정보라면 ‘users’ 테이블로 묶을 수 있어요.</p>
          </article>
          <article className="concept-card">
            <span className="concept-number">B</span>
            <h3>행 · Row</h3>
            <p>회원 한 명의 정보 묶음이에요. 새로운 회원이 가입하면 행 하나가 추가됩니다.</p>
          </article>
          <article className="concept-card">
            <span className="concept-number">C</span>
            <h3>열 · Column</h3>
            <p>이름, 이메일처럼 저장할 정보의 종류예요. 각 열에는 약속한 형태의 값이 들어갑니다.</p>
          </article>
        </div>

        <div className="table-lesson">
          <div className="table-copy">
            <span className="mini-label">눈으로 이해하기</span>
            <h3>회원 3명은 행 3개가 돼요</h3>
            <p>
              세로줄은 저장할 정보의 종류, 가로줄은 한 사람의 데이터입니다.
              데이터베이스에서는 각 사용자를 구별하기 위해 중복되지 않는 ID를 사용해요.
            </p>
            <div className="term-pills">
              <span><b>테이블</b> users</span>
              <span><b>행</b> 3개</span>
              <span><b>열</b> 3개</span>
            </div>
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <caption>users 테이블 예시</caption>
              <thead>
                <tr><th>id</th><th>name</th><th>email</th></tr>
              </thead>
              <tbody>
                <tr><td>001</td><td>민지</td><td>minji@example.com</td></tr>
                <tr><td>002</td><td>준호</td><td>junho@example.com</td></tr>
                <tr><td>003</td><td>소라</td><td>sora@example.com</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="auth-table-note">
          <span aria-hidden="true">꼭!</span>
          <p><strong>위의 users 표는 개념을 이해하기 위한 예시예요.</strong> 실제 Supabase 회원가입 사용자는 일반 Table Editor가 아니라 <b>Authentication → Users</b>에서 확인합니다.</p>
        </div>
      </section>

      <section className="flow-section">
        <div className="shell">
          <SectionTitle
            number="02"
            eyebrow="HOW IT WORKS"
            title="회원가입 버튼을 누르면 무슨 일이 생길까요?"
            description="화면에서 입력한 값이 바로 데이터베이스로 들어가는 것은 아니에요. 인증을 담당하는 Supabase Auth를 거쳐 안전하게 저장됩니다."
            dark
          />

          <div className="flow-diagram" aria-label="회원가입 데이터 이동 과정">
            <FlowNode icon="01" label="브라우저" detail="이름 · 이메일 · 비밀번호 입력" />
            <FlowArrow label="가입 요청" />
            <FlowNode icon="02" label="Supabase Auth" detail="정보 확인 · 비밀번호 보호" featured />
            <FlowArrow label="사용자 저장" />
            <FlowNode icon="03" label="데이터베이스" detail="새로운 사용자 ID 생성" />
          </div>

          <div className="safety-note">
            <span aria-hidden="true">!</span>
            <div>
              <strong>비밀번호를 일반 테이블에 직접 저장하지 마세요.</strong>
              <p>비밀번호 보호는 인증 서비스인 Supabase Auth에 맡깁니다. 관리자용 service_role 키도 브라우저 코드에 넣으면 안 돼요.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lesson-section shell" id="practice">
        <SectionTitle
          number="03"
          eyebrow="STEP BY STEP"
          title="이제 직접 연결해볼 차례예요"
          description="한 번에 모든 코드를 이해하려 하지 않아도 괜찮아요. 네 단계를 차례로 실행하고, 각 단계의 확인 질문에 답해보세요."
        />

        <div className="practice-layout">
          <div className="practice-steps">
            {practiceSteps.map((step) => (
              <article className="practice-step" key={step.number}>
                <div className="practice-step-head">
                  <span className="practice-number">{step.number}</span>
                  <span className="practice-time">{step.time}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="check-line"><span aria-hidden="true">□</span>{step.check}</div>
              </article>
            ))}
          </div>

          <aside className="file-tree-card" aria-label="초보자용 파일 구조">
            <span className="mini-label">SOURCE MAP</span>
            <h3>파일은 역할별로 나눠요</h3>
            <div className="file-tree">
              <p><span>📁</span> what-to-db</p>
              <p className="depth-1"><span>📁</span> app</p>
              <p className="depth-2"><span>TS</span> page.tsx <em>화면</em></p>
              <p className="depth-2"><span>CSS</span> globals.css <em>디자인</em></p>
              <p className="depth-1"><span>📁</span> components</p>
              <p className="depth-2"><span>TS</span> signup-card.tsx <em>가입 폼</em></p>
              <p className="depth-1"><span>📁</span> lib / supabase</p>
              <p className="depth-2"><span>TS</span> client.ts <em>DB 연결</em></p>
              <p className="depth-1"><span>⚙</span> .env.local <em>연결 정보</em></p>
            </div>
            <p className="file-tip">파일 이름보다 “각 파일이 무슨 일을 하는지”를 먼저 기억하세요.</p>
          </aside>
        </div>
      </section>

      <section className="code-section">
        <div className="shell">
          <SectionTitle
            number="04"
            eyebrow="READ THE CODE"
            title="코드는 세 조각으로 읽으면 쉬워요"
            description="연결 정보를 준비하고, Supabase 클라이언트를 만든 다음, 폼에서 회원가입 함수를 호출합니다."
            dark
          />

          <div className="code-lessons">
            <CodeLesson
              number="1"
              title="환경변수 준비"
              description="프로젝트 주소와 공개 키를 .env.local에 저장해요. NEXT_PUBLIC_은 브라우저에서 사용할 값이라는 뜻입니다."
              filename=".env.local"
              code={envCode}
              explanations={[
                ["NEXT_PUBLIC_", "홈페이지 화면에서도 사용할 수 있는 설정값이라는 표시"],
                ["SUPABASE_URL", "내 Supabase 프로젝트의 인터넷 주소"],
                ["PUBLISHABLE_KEY", "내 프로젝트에 연결할 때 사용하는 공개용 열쇠"],
              ]}
            />
            <CodeLesson
              number="2"
              title="Supabase 연결"
              description="두 환경변수로 홈페이지와 나의 Supabase 프로젝트를 연결합니다. 이 코드는 한 번만 만들면 돼요."
              filename="lib/supabase/client.ts"
              code={clientCode}
              explanations={[
                ["createClient", "홈페이지와 Supabase를 연결하는 도구"],
                ["process.env", ".env.local에 적어둔 값을 꺼내 읽는 방법"],
                ["supabase", "다른 파일에서 회원가입을 요청할 때 사용할 연결 객체"],
              ]}
            />
            <CodeLesson
              number="3"
              title="회원가입 요청"
              description="signUp에 이메일과 비밀번호를 전달합니다. await는 Supabase의 답이 올 때까지 기다리겠다는 뜻이에요."
              filename="components/signup-card.tsx"
              code={signupCode}
              explanations={[
                ["await", "Supabase에서 답이 올 때까지 잠시 기다리기"],
                ["data", "회원가입이 성공했을 때 받은 결과"],
                ["error", "회원가입이 실패했을 때 받은 이유"],
                ["signUp", "이메일과 비밀번호로 새 사용자를 만드는 함수"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="try-section shell" id="try">
        <div className="try-copy">
          <span className="section-number">05</span>
          <span className="eyebrow">TRY IT YOURSELF</span>
          <h2>이제 직접 회원가입을 해봐요</h2>
          <p>앞에서 배운 흐름을 떠올리며 오른쪽 폼을 작성해보세요. 입력한 정보는 Supabase Auth로 전달됩니다.</p>
          <ol className="try-checklist">
            <li><span>1</span><div><strong>이름과 이메일 입력</strong><p>연습에 사용할 정보를 입력해요.</p></div></li>
            <li><span>2</span><div><strong>6자 이상의 비밀번호 입력</strong><p>비밀번호는 일반 테이블에 저장되지 않아요.</p></div></li>
            <li><span>3</span><div><strong>회원가입 버튼 누르기</strong><p>성공 또는 이메일 확인 메시지를 읽어보세요.</p></div></li>
            <li><span>4</span><div><strong>Supabase에서 결과 확인</strong><p>Authentication → Users로 이동해요.</p></div></li>
          </ol>
          <div className="word-help">
            <strong>용어 도움말</strong>
            <p><b>Auth</b> = 사용자가 누구인지 확인하고 가입·로그인을 처리하는 기능</p>
            <p><b>Session</b> = 로그인 상태가 유지되고 있다는 표시</p>
          </div>
        </div>
        <SignupCard />
      </section>

      <section className="lesson-section shell trouble-section">
        <SectionTitle
          number="06"
          eyebrow="TROUBLESHOOTING"
          title="막혔다면 여기부터 확인하세요"
          description="오류는 실패가 아니라 확인할 위치를 알려주는 메시지입니다. 문구를 천천히 읽고 한 가지씩 확인해보세요."
        />

        <div className="trouble-list">
          <details>
            <summary><span>01</span> 회원가입 버튼을 눌러도 연결 안내만 나와요</summary>
            <p><code>.env.local</code> 파일이 프로젝트 최상단에 있는지, 두 환경변수 이름이 예시와 같은지 확인한 뒤 개발 서버를 다시 시작하세요.</p>
          </details>
          <details>
            <summary><span>02</span> 이메일을 확인하라는 메시지가 나와요</summary>
            <p>정상적인 동작입니다. Supabase에서 이메일 확인 기능이 켜져 있으면 메일의 확인 링크를 눌러야 가입이 완료됩니다.</p>
          </details>
          <details>
            <summary><span>03</span> 비밀번호 오류가 나와요</summary>
            <p>현재 실습 화면은 6자 이상을 요구합니다. Supabase 대시보드에서 더 강한 비밀번호 규칙을 설정했다면 그 조건도 만족해야 합니다.</p>
          </details>
          <details>
            <summary><span>04</span> 가입했는데 화면에 사용자 목록이 없어요</summary>
            <p>일반 Table Editor가 아니라 <strong>Authentication → Users</strong>에서 확인하세요. Auth 사용자는 별도의 인증 영역에서 관리됩니다.</p>
          </details>
        </div>
      </section>

      <section className="quiz-section" id="quiz">
        <div className="shell quiz-layout">
          <div className="quiz-intro">
            <span className="section-number">07</span>
            <span className="eyebrow">QUICK REVIEW</span>
            <h2>3문제로 오늘 배운 내용을 확인해요</h2>
            <p>틀려도 괜찮아요. 정답을 확인하며 핵심 개념을 한 번 더 기억해보세요.</p>
          </div>
          <QuizCard />
        </div>
      </section>

      <section className="finish-section shell">
        <div>
          <span className="eyebrow">YOU DID IT!</span>
          <h2>이제 회원가입의 흐름을 설명할 수 있어요</h2>
          <p>다음 단계에서는 로그인, 로그아웃, 그리고 나만 볼 수 있는 프로필 데이터로 확장해보세요.</p>
        </div>
        <a href="#signup-title">회원가입 다시 실습하기 <span aria-hidden="true">↑</span></a>
      </section>
    </>
  );
}

function SectionTitle({
  number,
  eyebrow,
  title,
  description,
  dark = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className={`lesson-heading ${dark ? "dark" : ""}`}>
      <span className="section-number">{number}</span>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function FlowNode({
  icon,
  label,
  detail,
  featured = false,
}: {
  icon: string;
  label: string;
  detail: string;
  featured?: boolean;
}) {
  return (
    <div className={`flow-node ${featured ? "featured" : ""}`}>
      <span>{icon}</span>
      <strong>{label}</strong>
      <p>{detail}</p>
    </div>
  );
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="flow-arrow" aria-hidden="true">
      <span>{label}</span>
      <i>→</i>
    </div>
  );
}

function CodeLesson({
  number,
  title,
  description,
  filename,
  code,
  explanations,
}: {
  number: string;
  title: string;
  description: string;
  filename: string;
  code: string;
  explanations: Array<[term: string, meaning: string]>;
}) {
  return (
    <article className="code-lesson">
      <div className="code-explanation">
        <span>{number}</span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="code-window">
        <div className="code-bar"><i /><i /><i /><span>{filename}</span></div>
        <pre><code>{code}</code></pre>
      </div>
      <div className="code-breakdown">
        <strong>한 줄씩 쉽게 읽기</strong>
        <dl>
          {explanations.map(([term, meaning]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
