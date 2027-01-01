import type { Metadata } from "next";
import { Emblem } from "@/app/projects/emblem";
import { projects } from "@/lib/site";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="pt-10 md:pl-[290px]">
      <h1 className="font-serif text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-muted">Small things I&apos;ve built, mostly for myself and my family.</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <li key={project.id}>
            <a href={project.url} className="group flex h-full flex-col overflow-hidden rounded-xl border border-rule transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none">
              <Emblem id={project.id} />
              <span className="block p-5">
                <span className="block font-serif text-xl font-bold group-hover:underline">{project.name}&nbsp;→</span>
                <span className="mt-2 block text-[15px] leading-relaxed text-muted">{project.about}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
