"use client";

import { useState } from "react";

const rows = [
  { id: 1, name: "민지", email: "minji@example.com" },
  { id: 2, name: "준호", email: "junho@example.com" },
];

export function TablePractice() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="practice-panel">
      <span className="practice-label">직접 해보기 · 1분</span>
      <h3>준호의 행을 눌러보세요</h3>
      <p>한 사람의 정보가 가로로 모인 한 줄을 <strong>행</strong>이라고 해요.</p>
      <div className="simple-table-wrap">
        <table>
          <caption>회원 테이블 예시</caption>
          <thead><tr><th scope="col">id</th><th scope="col">이름</th><th scope="col">이메일</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className={selected === row.id ? "selected-row" : ""}>
                <td colSpan={3}>
                  <button type="button" className="table-row-button" onClick={() => setSelected(row.id)} aria-label={`${row.name}의 행 선택`}>
                    <span>{row.id}</span><span>{row.name}</span><span>{row.email}</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={selected === 2 ? "practice-feedback correct" : "practice-feedback"} role="status" aria-live="polite">
        {selected === null ? "표에서 한 줄을 선택해보세요." : selected === 2 ? "맞아요! 준호의 정보는 두 번째 행에 모여 있어요." : "민지는 첫 번째 행에 있어요. 준호가 있는 줄을 다시 눌러보세요."}
      </p>
    </div>
  );
}
