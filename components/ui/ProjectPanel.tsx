import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { MediaFrame } from "./MediaFrame";

export function ProjectPanel({ project }: { project: Project }) {
  return (
    <article className={"panel " + project.slug}>
      {project.media.feature && <MediaFrame asset={project.media.feature} />}
      <div className="panel-body">
        <div className="meta flex flex-wrap justify-between gap-4">
          <span>{project.category}</span>
          <span className="accent">{project.status} {project.year}</span>
        </div>
        <h3 className="display">
          <Link href={"/work/" + project.slug}>{project.title}<ArrowUpRight aria-hidden /></Link>
        </h3>
        <div className="pair">
          <strong>{project.role}</strong>
          <p>{project.overview}</p>
        </div>
      </div>
    </article>
  );
}
