"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  currentUser,
  myEnrollments,
  enroll as enrollLocally,
} from "@/lib/demo-session";
export function EnrollButton({ slug }: { slug: string }) {
  const router = useRouter();
  const [enrolled, setEnrolled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setEnrolled(myEnrollments().includes(slug));
  }, [slug]);
  async function enroll() {
    setBusy(true);
    setError("");
    try {
      if (!currentUser()) {
        router.push("/login");
        return;
      }
      enrollLocally(slug);
      setEnrolled(true);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Não foi possível realizar a matrícula.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {enrolled ? (
        <Link href="/minha-conta" className="button button-full">
          Você já está matriculado
        </Link>
      ) : (
        <button className="button button-full" onClick={enroll} disabled={busy}>
          {busy ? "Matriculando..." : "Quero me matricular"}
        </button>
      )}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
    </>
  );
}
