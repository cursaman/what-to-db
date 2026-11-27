export const chapters = [
  {
    slug: "database-basics",
    number: 1,
    title: "데이터베이스 이해하기",
    description: "테이블, 행, 열과 CRUD를 일상적인 예시로 배워요.",
    duration: "20분",
  },
  {
    slug: "supabase-setup",
    number: 2,
    title: "Supabase 준비하기",
    description: "프로젝트를 만들고 홈페이지에 필요한 연결 정보를 찾아요.",
    duration: "20분",
  },
  {
    slug: "connect-nextjs",
    number: 3,
    title: "Next.js와 연결하기",
    description: "환경변수와 Supabase 클라이언트 코드를 천천히 읽어봐요.",
    duration: "25분",
  },
  {
    slug: "signup",
    number: 4,
    title: "회원가입 완성하기",
    description: "직접 계정을 만들고 Supabase에서 저장 결과를 확인해요.",
    duration: "40분",
  },
] as const;

export type Chapter = (typeof chapters)[number];

export const progressStorageKey = "what-to-db-completed";
export const progressEvent = "what-to-db-progress";

export function getChapter(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}
