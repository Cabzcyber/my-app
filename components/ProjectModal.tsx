"use client";

import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import RightSlideDrawer from "./RightSlideDrawer";
import { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  return (
    <RightSlideDrawer
      isOpen={isOpen && Boolean(project)}
      onClose={onClose}
      titleId="project-drawer-title"
      title={project?.title ?? ""}
      closeLabel="Close project drawer"
      badge={
        project ? (
          <span className="px-2 py-0.5 rounded-md bg-[#6F5849] text-[#F6EBCE] text-[11px] font-medium">
            {project.primaryTag}
          </span>
        ) : null
      }
      meta={project ? `${project.category} · ${project.year}` : undefined}
      footerAction={
        project ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6F5849] text-[#F6EBCE] text-[13px] font-medium hover:bg-[#5E493C] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View Source</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        ) : null
      }
    >
      {project && (
        <>
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#A78B71]/30 bg-[#EFE2C1]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, 480px"
              className="object-cover"
            />
          </div>

          <div>
            <h3 className="text-[11.5px] font-mono uppercase tracking-wider text-[#8C735B] mb-1.5">
              Overview
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#3B2D24]">
              {project.description}
            </p>
          </div>

          {project.highlights.length > 0 && (
            <div>
              <h3 className="text-[11.5px] font-mono uppercase tracking-wider text-[#8C735B] mb-2">
                Key Highlights
              </h3>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] leading-relaxed text-[#6F5849]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6F5849] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-[11.5px] font-mono uppercase tracking-wider text-[#8C735B] mb-2">
              Stack &amp; Tags
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md border border-[#A78B71]/35 bg-[#F6EBCE]/80 text-[12px] text-[#3B2D24]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </RightSlideDrawer>
  );
}
