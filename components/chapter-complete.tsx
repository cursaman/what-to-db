"use client";

import { setCourseProgress, useCourseProgress } from "@/lib/use-course-progress";

export function ChapterComplete({ slug }: { slug: string }) {
  const completed = useCourseProgress();
  const isComplete = completed.includes(slug);

  function toggleComplete() {
    const next = completed.includes(slug)
      ? completed.filter((item) => item !== slug)
      : [...completed, slug];

    setCourseProgress(next);
  }

  return (
    <button
      className={isComplete ? "complete-button done" : "complete-button"}
      type="button"
      onClick={toggleComplete}
    >
      <span aria-hidden="true">{isComplete ? "✓" : "○"}</span>
      {isComplete ? "학습 완료 · 취소하기" : "이 챕터를 이해했어요"}
    </button>
  );
}
