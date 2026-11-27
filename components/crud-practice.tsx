"use client";

import { useState } from "react";

const choices = [
  { key: "C", label: "Create · 생성" },
  { key: "R", label: "Read · 조회" },
  { key: "U", label: "Update · 수정" },
  { key: "D", label: "Delete · 삭제" },
] as const;

export function CrudPractice() {
  const [answer, setAnswer] = useState<string | null>(null);

  return (
    <div className="practice-panel">
      <span className="practice-label">직접 해보기 · 1분</span>
      <h3>회원의 이름을 바꾸려면?</h3>
      <p>이미 저장된 회원의 이름을 “준호”에서 “지훈”으로 바꾸는 상황이에요. 어떤 작업일까요?</p>
      <div className="crud-choices" role="group" aria-label="CRUD 작업 선택">
        {choices.map((choice) => (
          <button key={choice.key} type="button" aria-pressed={answer === choice.key} onClick={() => setAnswer(choice.key)}>
            {choice.label}
          </button>
        ))}
      </div>
      <p className={answer === "U" ? "practice-feedback correct" : "practice-feedback"} role="status" aria-live="polite">
        {answer === null
          ? "위에서 하나를 골라보세요. 실제 데이터는 바뀌지 않아요."
          : answer === "U"
            ? "맞아요! 기존 값을 바꾸는 것은 Update(수정)예요."
            : "아직 아니에요. 새로 만들거나 읽거나 지우는 것이 아니라, 기존 값을 바꾸는 작업을 찾아보세요."}
      </p>
    </div>
  );
}
