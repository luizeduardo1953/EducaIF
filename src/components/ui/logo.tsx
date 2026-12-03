import Link from "next/link";
import { BookOpen, GraduationCap } from "lucide-react";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="EducaIF — início"
    >
      <span className="logo-symbol">
        <GraduationCap size={27} />
        <BookOpen size={31} />
      </span>
      <span>
        Educa<span>IF</span>
        <small>CONHECIMENTO QUE TRANSFORMA</small>
      </span>
    </Link>
  );
}
