"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/lib/course";
import { useCourseProgress } from "@/lib/use-course-progress";

export function CourseSidebar() {
  const pathname = usePathname();
  const completed = useCourseProgress();

  const percent = Math.round((completed.length / chapters.length) * 100);

  return (
    <aside className="course-sidebar">
      <div className="course-sidebar-title">
        <span>마지막 4주차</span>
        <strong>Supabase 회원가입</strong>
      </div>

      <div className="course-progress" aria-label={`학습 진행률 ${percent}%`}>
        <div><span>학습 진행률</span><strong>{percent}%</strong></div>
        <div className="progress-track"><i style={{ width: `${percent}%` }} /></div>
      </div>

      <nav aria-label="수업 목차">
        {chapters.map((chapter) => {
          const href = `/learn/${chapter.slug}`;
          const isActive = pathname === href;
          const isDone = completed.includes(chapter.slug);

          return (
            <Link className={isActive ? "active" : ""} href={href} key={chapter.slug}>
              <span className={isDone ? "chapter-dot done" : "chapter-dot"}>
                {isDone ? "✓" : chapter.number}
              </span>
              <span><small>{chapter.duration}</small><strong>{chapter.title}</strong></span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-help">
        <strong>막혀도 괜찮아요</strong>
        <p>코드를 외우지 말고, 지금 코드가 무슨 일을 하는지만 이해해보세요.</p>
      </div>
    </aside>
  );
}
