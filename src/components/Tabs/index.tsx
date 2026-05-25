"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Tabs() {
  const path = usePathname();

  return (
    <div className="border-b mt-10 mb-4 flex justify-around text-white/60">
      <Link
        href="/"
        className={`pb-2 w-full text-center ${path === "/" ? "border-b border-indigo-500" : ""}`}
      >
        Sobre
      </Link>
      <Link
        href="/experiences"
        className={`pb-2 w-full text-center ${path === "/experiences" ? "border-b border-indigo-500" : ""}`}
      >
        Experiencias
      </Link>
      <Link
        href="/projects"
        className={`pb-2 w-full text-center ${path === "/projects" ? "border-b border-indigo-500" : ""}`}
      >
        Projetos
      </Link>
    </div>
  );
}
