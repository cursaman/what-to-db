# what-to-db

코덱스로 홈페이지를 만들며 Supabase 회원가입과 데이터베이스의 흐름을 배우는 초보자용 교육 사이트입니다.

## 시작하기

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## Supabase 연결

`.env.local`의 두 값을 Supabase 프로젝트 설정에서 확인한 값으로 교체합니다.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

클라이언트에는 Publishable key(또는 기존 anon key)만 사용하세요. `service_role` 키는 절대 넣지 않습니다.

이메일 확인 기능을 사용할 경우 Supabase Authentication URL 설정에서 `http://localhost:3000`을 Redirect URL로 등록하세요.

## 수업 실습 순서

1. Supabase 프로젝트를 만들고 URL과 Publishable key를 확인합니다.
2. `.env.local`에 연결 정보를 입력합니다.
3. `npm run dev`로 개발 서버를 실행합니다.
4. 이름, 이메일, 비밀번호를 입력해 회원가입합니다.
5. 성공 메시지 또는 이메일 인증 안내를 확인합니다.
6. Supabase 대시보드의 Authentication 사용자 목록에서 결과를 확인합니다.
