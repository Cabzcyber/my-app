"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";

interface WorkGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function WorkGrid({ onSelectProject }: WorkGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.description,
        project.primaryTag,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  return (
    <section aria-label="Selected projects">
      {/* Top Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#6F5849] text-[#F6EBCE] shadow-sm"
                    : "bg-[#FAF3DF]/75 border border-[#A78B71]/30 text-[#6F5849] hover:border-[#6F5849]/55 hover:text-[#3B2D24]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Live Search Pill */}
        <div className="relative w-full md:w-[270px]">
          <Search
            className="w-3.5 h-3.5 text-[#8C735B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Try healthcare, IoT, Next.js..."
            aria-label="Search projects"
            className="w-full h-9 pl-9 pr-8 rounded-full border border-[#A78B71]/35 bg-[#FAF3DF]/80 text-[12.5px] text-[#3B2D24] placeholder:text-[#8C735B] focus:outline-none focus:border-[#6F5849] focus:bg-[#FAF3DF] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C735B] hover:text-[#3B2D24] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Framed Canvas with Architectural Corner Brackets */}
      <div className="relative p-3 sm:p-5">
        {/* Top-left & Top-right Registration Brackets */}
        <span
          className="hidden sm:block absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[#A78B71]/55 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[#A78B71]/55 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-[#A78B71]/40 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[#A78B71]/40 pointer-events-none"
          aria-hidden="true"
        />

        {filteredProjects.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl border border-dashed border-[#A78B71]/45 bg-[#FAF3DF]/55">
            <p className="font-serif text-lg text-[#3B2D24]">
              No matching projects found.
            </p>
            <p className="text-[13px] text-[#8C735B] mt-1">
              Try another keyword or reset the active filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-1.5 rounded-lg bg-[#6F5849] text-[#F6EBCE] text-[12.5px] font-medium hover:bg-[#5E493C] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col"
              >
                {/* Clickable Preview Card */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#A78B71]/30 bg-[#EFE2C1]/80 shadow-[0_2px_10px_rgba(59,45,36,0.06)] group-hover:shadow-[0_12px_26px_rgba(59,45,36,0.12)] group-hover:border-[#6F5849]/45 group-hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-left"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                {/* Title Row + Direct GitHub Link */}
                <div className="flex items-start justify-between gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left text-[14.5px] font-medium text-[#3B2D24] group-hover:text-[#6F5849] transition-colors cursor-pointer leading-snug"
                  >
                    {project.title}
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} repository`}
                    title="Open GitHub Repository"
                    className="p-1 -mr-1 rounded-md text-[#8C735B] hover:text-[#3B2D24] hover:bg-[#E5BF89]/40 transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Tag Pills Row */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#6F5849] text-[#F6EBCE] text-[11px] font-medium tracking-tight">
                    {project.primaryTag}
                  </span>
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md border border-[#A78B71]/35 bg-[#FAF3DF]/75 text-[#6F5849] text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
