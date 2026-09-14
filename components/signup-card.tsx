"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type FormStatus =
  | { kind: "idle"; message: "" }
  | { kind: "success" | "error" | "info"; message: string };

export function SignupCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ kind: "idle", message: "" });

    if (password.length < 6) {
      setStatus({ kind: "error", message: "비밀번호는 6자 이상 입력해주세요." });
      return;
    }

    const supabase = getSupabaseBrowserClient();

    if (!supabase) {
      setStatus({
        kind: "info",
        message: ".env.local에 Supabase URL과 Publishable Key를 먼저 입력해주세요.",
      });
      return;
    }

    setIsSubmitting(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: name.trim() },
        emailRedirectTo: window.location.origin,
      },
    });

    setIsSubmitting(false);

    if (error) {
      setStatus({ kind: "error", message: getFriendlyError(error.message) });
      return;
    }

    if (data.session) {
      setStatus({ kind: "success", message: `${name}님, 회원가입이 완료됐어요!` });
    } else {
      setStatus({
        kind: "success",
        message: `${name}님, 이메일로 보낸 확인 링크를 눌러 가입을 완료해주세요.`,
      });
    }

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <section className="signup-card" aria-labelledby="signup-title">
      <div className="card-heading">
        <div>
          <span className="eyebrow">LIVE PRACTICE</span>
          <h2 id="signup-title">첫 계정을 만들어볼까요?</h2>
        </div>
        <span className="step-badge">STEP 01</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="name">이름</label>
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="홍길동"
            autoComplete="name"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="email">이메일</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="hello@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="field-group">
          <div className="label-row">
            <label htmlFor="password">비밀번호</label>
            <span>6자 이상</span>
          </div>
          <div className="password-wrap">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="비밀번호 입력"
              autoComplete="new-password"
              minLength={6}
              required
            />
            <button
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
            >
              {showPassword ? "숨기기" : "보기"}
            </button>
          </div>
        </div>

        <label className="agree-row">
          <input type="checkbox" required />
          <span>실습용 계정 생성에 동의합니다.</span>
        </label>

        <button className="submit-button" type="submit" disabled={isSubmitting}>
          <span>{isSubmitting ? "계정을 만드는 중..." : "무료로 시작하기"}</span>
          {isSubmitting ? null : <span aria-hidden="true">→</span>}
        </button>

        {status.kind !== "idle" ? (
          <p className={`form-message ${status.kind}`} role="status">
            {status.message}
          </p>
        ) : null}
      </form>

      <p className="security-note">
        <span aria-hidden="true">✓</span>
        비밀번호는 Supabase Auth가 안전하게 처리합니다.
      </p>
    </section>
  );
}

function getFriendlyError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("already registered") || normalized.includes("already been registered")) {
    return "이미 가입된 이메일입니다.";
  }

  if (normalized.includes("password")) {
    return "비밀번호 조건을 확인해주세요.";
  }

  if (normalized.includes("email")) {
    return "이메일 주소를 확인해주세요.";
  }

  return `회원가입에 실패했습니다: ${message}`;
}
