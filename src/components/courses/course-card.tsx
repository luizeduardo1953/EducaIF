import Link from "next/link";
import { Clock3, BarChart3, MonitorPlay } from "lucide-react";
import type { Course } from "@/data/courses";
import { CourseArt } from "./course-art";
export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <Link
        href={`/cursos/${course.slug}`}
        className="card-image-link"
        aria-label={`Ver curso ${course.title}`}
      >
        <CourseArt kind={course.art} />
        <span className="free-badge">Gratuito</span>
      </Link>
      <div className="card-body">
        <div className="card-category">
          {course.category}
          <span>
            <MonitorPlay size={14} /> On-line
          </span>
        </div>
        <h3>
          <Link href={`/cursos/${course.slug}`}>{course.title}</Link>
        </h3>
        <p>{course.description}</p>
        <div className="course-meta">
          <span>
            <Clock3 size={15} />
            {course.hours} horas
          </span>
          <span>
            <BarChart3 size={15} />
            {course.level}
          </span>
        </div>
        <div className="card-footer">
          <span className="mini-avatar">{course.initials}</span>
          <span>{course.instructor}</span>
          <Link href={`/cursos/${course.slug}`}>Ver curso</Link>
        </div>
      </div>
    </article>
  );
}
