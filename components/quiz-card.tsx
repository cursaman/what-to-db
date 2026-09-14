"use client";

import { useState, type FormEvent } from "react";

const questions = [
  {
    id: "row",
    question: "회원 한 명의 정보 묶음을 무엇이라고 할까요?",
    options: ["열(Column)", "행(Row)", "테이블 이름"],
    answer: "행(Row)",
  },
  {
    id: "password",
    question: "사용자의 비밀번호는 어디에서 처리해야 할까요?",
    options: ["일반 users 테이블", "브라우저 저장소", "Supabase Auth"],
    answer: "Supabase Auth",
  },
  {
    id: "method",
    question: "Supabase 회원가입에 사용하는 함수는 무엇일까요?",
    options: ["signUp()", "saveUser()", "makeTable()"],
    answer: "signUp()",
  },
];

export function QuizCard() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextScore = questions.reduce(
      (total, question) => total + (answers[question.id] === question.answer ? 1 : 0),
      0,
    );
    setScore(nextScore);
  }

  function resetQuiz() {
    setAnswers({});
    setScore(null);
  }

  return (
    <form className="quiz-card" onSubmit={handleSubmit}>
      {questions.map((question, questionIndex) => (
        <fieldset key={question.id}>
          <legend><span>Q{questionIndex + 1}</span>{question.question}</legend>
          <div className="quiz-options">
            {question.options.map((option) => {
              const inputId = `${question.id}-${option}`;
              return (
                <label key={option} htmlFor={inputId}>
                  <input
                    id={inputId}
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={() => {
                      setAnswers((current) => ({ ...current, [question.id]: option }));
                      setScore(null);
                    }}
                    required
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      {score === null ? (
        <button className="quiz-button" type="submit">정답 확인하기 <span aria-hidden="true">→</span></button>
      ) : (
        <div className="quiz-result" role="status">
          <div>
            <strong>{score} / {questions.length}</strong>
            <p>{score === questions.length ? "완벽해요! 핵심 개념을 모두 이해했어요." : "정답을 다시 살펴보고 한 번 더 도전해보세요."}</p>
          </div>
          <button type="button" onClick={resetQuiz}>다시 풀기</button>
        </div>
      )}
    </form>
  );
}
