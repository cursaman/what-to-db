import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChapterComplete } from "@/components/chapter-complete";
import { CrudPractice } from "@/components/crud-practice";
import { SignupCard } from "@/components/signup-card";
import { TablePractice } from "@/components/table-practice";
import { chapters, getChapter } from "@/lib/course";

type Props = { params: Promise<{ chapter: string }> };

export function generateStaticParams() {
  return chapters.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  return { title: chapter ? `${chapter.title} | what-to-db` : "수업을 찾을 수 없어요" };
}

export default async function ChapterPage({ params }: Props) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const index = chapters.findIndex((item) => item.slug === slug);
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const takeaways: Record<string, string> = {
    "database-basics": "테이블은 정보를 모은 표예요. 데이터를 만들고, 읽고, 바꾸고, 지우는 네 가지 작업을 CRUD라고 해요.",
    "supabase-setup": "Project URL은 프로젝트 주소이고 Publishable Key는 브라우저에서 쓰는 공개용 키예요.",
    "connect-nextjs": ".env.local의 두 값을 읽어 Supabase 클라이언트를 만들어요.",
    signup: "이메일과 비밀번호로 가입하고, 이름은 사용자 메타데이터에 함께 전달해요.",
  };

  return (
    <article className="lesson-article">
      <div className="lesson-kicker">
        <span>CHAPTER {String(chapter.number).padStart(2, "0")}</span>
        <span>{chapter.duration}</span>
      </div>
      <h1>{chapter.title}</h1>
      <p className="lesson-intro">{chapter.description}</p>

      <LessonBody slug={slug} />

      <aside className="lesson-takeaway" aria-label="이번 챕터 요약">
        <span>여기까지 기억해요</span>
        <p>{takeaways[slug]}</p>
      </aside>

      <ChapterComplete slug={slug} />

      <nav className="lesson-navigation" aria-label="챕터 이동">
        {previous ? (
          <Link href={`/learn/${previous.slug}`}><small>이전</small><strong>← {previous.title}</strong></Link>
        ) : <span />}
        {next ? (
          <Link className="next" href={`/learn/${next.slug}`}><small>다음</small><strong>{next.title} →</strong></Link>
        ) : (
          <Link className="next" href="/"><small>과정 완료</small><strong>처음으로 돌아가기 →</strong></Link>
        )}
      </nav>
    </article>
  );
}

function LessonBody({ slug }: { slug: string }) {
  if (slug === "database-basics") return <DatabaseBasics />;
  if (slug === "supabase-setup") return <SupabaseSetup />;
  if (slug === "connect-nextjs") return <ConnectNextjs />;
  return <SignupLesson />;
}

function DatabaseBasics() {
  return (
    <div className="lesson-body">
      <section>
        <h2>데이터베이스는 정리된 보관함이에요</h2>
        <p>회원 이름과 이메일을 메모장에 계속 적으면 나중에는 찾기 어려워져요. 데이터베이스는 같은 종류의 정보를 정해진 규칙에 맞춰 보관합니다.</p>
        <div className="analogy-card"><span aria-hidden="true">💡</span><p><strong>엑셀 표를 떠올려보세요.</strong><br />가로 한 줄에는 한 사람의 정보가, 세로 한 칸에는 이름이나 이메일 같은 정보의 종류가 들어갑니다.</p></div>
      </section>

      <section>
        <h2>세 가지 단어만 기억해요</h2>
        <div className="term-grid">
          <div><span>TABLE</span><strong>테이블</strong><p>같은 종류의 데이터를 모아둔 표</p></div>
          <div><span>ROW</span><strong>행</strong><p>회원 한 명의 정보 묶음</p></div>
          <div><span>COLUMN</span><strong>열</strong><p>이름, 이메일 같은 정보의 종류</p></div>
        </div>
      </section>

      <section>
        <h2>표에서 직접 찾아볼까요?</h2>
        <TablePractice />
      </section>

      <section>
        <h2>데이터에 하는 네 가지 일, CRUD</h2>
        <p>데이터를 저장한 뒤에는 새로 만들고, 찾아보고, 고치고, 지울 수 있어요. 각 영어 단어의 첫 글자를 모아 <strong>CRUD</strong>라고 부릅니다.</p>
        <div className="crud-grid">
          <div><span>C · Create</span><strong>생성</strong><p>새 회원을 등록해요.</p></div>
          <div><span>R · Read</span><strong>조회</strong><p>등록된 회원을 찾아봐요.</p></div>
          <div><span>U · Update</span><strong>수정</strong><p>회원의 이름을 바꿔요.</p></div>
          <div><span>D · Delete</span><strong>삭제</strong><p>회원 정보를 지워요.</p></div>
        </div>
        <div className="learning-note"><strong>이번 수업에서 실제로 하는 작업</strong><p>마지막 챕터의 회원가입은 새 사용자를 만드는 Create에 해당해요. Read, Update, Delete는 개념만 배웁니다. 이 페이지의 연습은 실제 데이터베이스에 요청을 보내지 않아요.</p></div>
        <CrudPractice />
      </section>

      <section>
        <h2>회원 한 명을 어떻게 구별할까요?</h2>
        <p>이름은 같은 사람이 있을 수 있어요. 그래서 표에는 각 사람을 구별하는 <code>id</code> 같은 고유한 값이 필요합니다. 앞의 예시에서 민지는 1, 준호는 2로 구별해요.</p>
        <div className="learning-note"><strong>생각해보기</strong><p>준호의 이메일을 바꿀 때 이름만 보고 찾으면 같은 이름의 다른 사람을 바꿀 수도 있어요. 고유한 값으로 정확한 행을 찾은 뒤 수정해야 합니다.</p></div>
      </section>
    </div>
  );
}

function SupabaseSetup() {
  return (
    <div className="lesson-body">
      <section>
        <h2>Supabase는 무엇인가요?</h2>
        <p>우리가 데이터베이스 서버를 처음부터 만들지 않아도, 온라인에서 데이터 저장과 회원 인증 기능을 사용할 수 있게 도와주는 서비스예요.</p>
        <div className="three-flow"><div><span>나의 홈페이지</span><strong>가입 정보를 보냄</strong></div><i>→</i><div className="accent"><span>Supabase Auth</span><strong>사용자를 확인함</strong></div><i>→</i><div><span>데이터베이스</span><strong>사용자를 저장함</strong></div></div>
      </section>

      <section>
        <h2>프로젝트를 준비해요</h2>
        <ol className="instruction-list">
          <li><span>1</span><div><strong>Supabase에 로그인하기</strong><p>supabase.com에서 계정을 만들고 대시보드로 이동해요.</p></div></li>
          <li><span>2</span><div><strong>새 프로젝트 만들기</strong><p>New project 버튼을 누르고 프로젝트 이름과 비밀번호를 정해요.</p></div></li>
          <li><span>3</span><div><strong>연결 정보 찾기</strong><p>프로젝트 설정에서 Project URL과 Publishable Key를 확인해요.</p></div></li>
        </ol>
      </section>

      <section>
        <h2>두 가지 연결 정보</h2>
        <div className="key-cards"><div><code>Project URL</code><strong>프로젝트 주소</strong><p>내 Supabase 프로젝트가 인터넷 어디에 있는지 알려줘요.</p></div><div><code>Publishable Key</code><strong>공개용 열쇠</strong><p>홈페이지에서 Supabase에 요청을 보낼 때 사용해요.</p></div></div>
        <div className="warning-card"><span>주의</span><p><strong>service_role 키는 절대 홈페이지 코드에 넣지 마세요.</strong> 관리자 권한이 있는 비밀 열쇠입니다.</p></div>
        <div className="learning-note"><strong>확인해보세요</strong><p>Supabase 대시보드에서 Project URL과 Publishable Key를 찾았다면 이 챕터의 목표를 달성했어요. 이 페이지에 키를 입력할 필요는 없습니다.</p></div>
      </section>
      <section>
        <h2>헷갈리기 쉬운 두 비밀번호</h2>
        <div className="compare-grid">
          <div><strong>프로젝트를 만들 때 정한 비밀번호</strong><p>프로젝트 설정 과정에서 쓰는 값이에요. 홈페이지의 가입 폼에 입력하지 않습니다.</p></div>
          <div><strong>회원가입 폼의 비밀번호</strong><p>새 사용자가 자신의 계정에 사용할 값이에요. Supabase Auth로 전달됩니다.</p></div>
        </div>
        <div className="learning-note"><strong>다음 장으로 가기 전</strong><p>Project URL과 Publishable Key가 어디에 있는지 확인하세요. 값을 이 페이지에 붙여 넣거나 다른 사람에게 보낼 필요는 없습니다.</p></div>
      </section>
    </div>
  );
}

function ConnectNextjs() {
  return (
    <div className="lesson-body">
      <section>
        <h2>먼저 환경변수 파일을 만들어요</h2>
        <p>프로젝트 가장 바깥쪽에 <code>.env.local</code> 파일을 만들고 Supabase에서 확인한 두 값을 적습니다.</p>
        <CodeBlock filename=".env.local" code={`NEXT_PUBLIC_SUPABASE_URL=https://프로젝트.supabase.co\nNEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=공개키`} />
        <div className="word-list"><p><code>NEXT_PUBLIC_</code><span>홈페이지 화면에서 사용할 설정값이라는 표시</span></p><p><code>SUPABASE_URL</code><span>내 Supabase 프로젝트의 주소</span></p></div>
      </section>

      <section>
        <h2>Supabase 연결 파일을 만들어요</h2>
        <p><code>lib/supabase/client.ts</code>에 다음 코드를 작성합니다.</p>
        <CodeBlock filename="lib/supabase/client.ts" code={`import { createClient } from '@supabase/supabase-js'\n\nexport const supabase = createClient(\n  process.env.NEXT_PUBLIC_SUPABASE_URL!,\n  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!\n)`} />
        <div className="word-list"><p><code>createClient</code><span>홈페이지와 Supabase를 연결하는 도구</span></p><p><code>process.env</code><span>.env.local에 적어둔 값을 꺼내는 방법</span></p></div>
      </section>

      <section>
        <h2>연결이 안 된다면?</h2>
        <div className="checklist-card"><p><span>✓</span> 파일 이름이 정확히 <code>.env.local</code>인지 확인하기</p><p><span>✓</span> 값 앞뒤에 따옴표나 빈칸을 넣지 않았는지 확인하기</p><p><span>✓</span> 파일을 만든 뒤 개발 서버를 다시 시작하기</p></div>
      </section>
      <section>
        <h2>코드가 값을 읽는 순서</h2>
        <ol className="instruction-list">
          <li><span>1</span><div><strong>설정값을 적어요</strong><p><code>.env.local</code>에 프로젝트 주소와 공개용 키를 각각 한 줄씩 적습니다.</p></div></li>
          <li><span>2</span><div><strong>코드가 설정값을 읽어요</strong><p><code>process.env</code>가 이름에 맞는 값을 가져옵니다. <code>NEXT_PUBLIC_</code>가 붙은 값은 브라우저 코드에서도 사용할 수 있어요.</p></div></li>
          <li><span>3</span><div><strong>연결 도구를 만들어요</strong><p><code>createClient</code>가 두 값을 받아 홈페이지에서 사용할 Supabase 클라이언트를 만듭니다.</p></div></li>
        </ol>
        <div className="learning-note"><strong>이 사이트의 실제 코드</strong><p>수업의 짧은 예제와 달리 실제 연결 파일은 값이 없을 때 클라이언트를 만들지 않습니다. 그래서 설정 전에도 수업 화면을 볼 수 있어요.</p></div>
      </section>
    </div>
  );
}

function SignupLesson() {
  return (
    <div className="lesson-body">
      <section className="signup-readiness">
        <h2>실습 전에 준비됐는지 확인해요</h2>
        <p>내 Supabase 프로젝트로 직접 실습하려면 아래 두 단계를 먼저 마쳐주세요. 이 페이지로 바로 왔다면 2장부터 시작하면 됩니다.</p>
        <ol className="instruction-list">
          <li><span>1</span><div><strong>Supabase 프로젝트 만들기</strong><p><Link href="/learn/supabase-setup">2장 Supabase 준비하기</Link>에서 Project URL과 Publishable Key를 찾습니다.</p></div></li>
          <li><span>2</span><div><strong>홈페이지와 연결하기</strong><p><Link href="/learn/connect-nextjs">3장 Next.js와 연결하기</Link>를 따라 환경변수를 설정합니다.</p></div></li>
        </ol>
        <p className="signup-readiness-note">수업 사이트에서 실습할 때는 배포된 사이트가 Supabase에 연결되어 있어야 해요. 자신의 프로젝트로 연습한다면 로컬에서 실행한 홈페이지를 사용하세요.</p>
      </section>
      <section>
        <h2>회원가입 코드를 읽어봐요</h2>
        <p>폼에서 받은 이메일과 비밀번호를 <code>signUp</code> 함수에 전달합니다. 이름은 <code>display_name</code>이라는 사용자 정보로 함께 보냅니다.</p>
        <CodeBlock filename="components/signup-card.tsx · 핵심 부분" code={`const { data, error } = await supabase.auth.signUp({\n  email: email.trim(),\n  password,\n  options: {\n    data: { display_name: name.trim() },\n    emailRedirectTo: window.location.origin,\n  },\n})`} />
        <div className="word-list"><p><code>signUp</code><span>새 사용자를 만드는 요청</span></p><p><code>display_name</code><span>입력한 이름을 보관하는 사용자 메타데이터</span></p><p><code>emailRedirectTo</code><span>이메일 확인 후 돌아올 주소</span></p><p><code>data / error</code><span>요청 결과와 오류</span></p></div>
      </section>

      <section>
        <h2>이제 직접 가입해보세요</h2>
        <p>이름, 이메일, 6자 이상의 비밀번호를 입력하고 결과 메시지를 확인합니다. 버튼을 누르면 실제 Supabase 프로젝트에 계정 생성 요청을 보냅니다.</p>
        <div className="learning-note"><strong>입력한 값은 어디로 갈까요?</strong><p>이메일과 비밀번호는 Supabase Auth로 전달됩니다. 이름은 사용자의 <code>display_name</code> 메타데이터로 전달되며, 이 사이트의 별도 회원 테이블에는 저장하지 않습니다.</p></div>
        <div className="signup-practice"><SignupCard /></div>
      </section>

      <section>
        <h2>저장된 사용자를 확인해요</h2>
        <ol className="instruction-list compact"><li><span>1</span><div><strong>Supabase 대시보드 열기</strong></div></li><li><span>2</span><div><strong>Authentication 메뉴 선택</strong></div></li><li><span>3</span><div><strong>Users에서 가입 이메일 확인</strong></div></li></ol>
        <div className="analogy-card"><span aria-hidden="true">✓</span><p><strong>여기까지 보이면 성공이에요.</strong><br />회원가입 폼의 정보가 Supabase Auth를 거쳐 새로운 사용자로 저장됐습니다.</p></div>
      </section>
      <section>
        <h2>결과 메시지를 읽어봐요</h2>
        <div className="result-grid">
          <div><strong>가입이 완료됐어요</strong><p>가입 요청이 성공하고 바로 사용할 세션이 만들어진 상태예요.</p></div>
          <div><strong>이메일 확인 링크를 눌러주세요</strong><p>요청은 처리됐지만 이메일 확인이 남아 있어요. 메일함을 확인하세요.</p></div>
          <div><strong>설정값을 먼저 입력해주세요</strong><p>홈페이지에 Supabase URL 또는 Publishable Key가 설정되지 않았어요. 3장의 연결 단계를 확인하세요.</p></div>
          <div><strong>회원가입에 실패했습니다</strong><p>입력값이나 프로젝트 설정을 다시 확인하세요. 화면에 표시된 오류 내용을 함께 읽어보세요.</p></div>
        </div>
      </section>
    </div>
  );
}

function CodeBlock({ filename, code }: { filename: string; code: string }) {
  return <div className="lesson-code"><div><i /><i /><i /><span>{filename}</span></div><pre><code>{code}</code></pre></div>;
}
