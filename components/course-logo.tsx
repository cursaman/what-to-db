import Link from "next/link";

export function CourseLogo() {
  return (
    <Link className="course-logo" href="/" aria-label="what-to-db 홈">
      <span aria-hidden="true"><i /><i /><i /></span>
      <strong>what-to-db</strong>
    </Link>
  );
}
