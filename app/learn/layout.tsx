import Link from "next/link";
import { CourseLogo } from "@/components/course-logo";
import { CourseSidebar } from "@/components/course-sidebar";

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="learn-shell">
      <header className="learn-header">
        <CourseLogo />
        <Link href="/">과정 소개</Link>
      </header>
      <div className="learn-grid">
        <CourseSidebar />
        <main className="lesson-main">{children}</main>
      </div>
    </div>
  );
}
