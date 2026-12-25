"use client";

import { BookOpen, GraduationCap, Languages, Wrench } from "lucide-react";
import {
  EDUCATION,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function AboutView() {
  return (
    <div className="space-y-10">
      {/* Bio Card */}
      <section aria-labelledby="about-heading">
        <div className="mb-5">
          <h2
            id="about-heading"
            className="font-serif text-2xl sm:text-[1.75rem] text-[#3B2D24] tracking-tight"
          >
            About Me
          </h2>
          <p className="text-[13.5px] text-[#8C735B] mt-1">
            Background, academic journey, and technical toolkit.
          </p>
        </div>

        <div className="rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/80 p-6 shadow-[0_2px_10px_rgba(59,45,36,0.04)]">
          <div className="flex items-center gap-2 text-[12px] font-mono uppercase tracking-wider text-[#8C735B] mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#6F5849]" />
            <span>Profile Summary</span>
          </div>
          <p className="text-[14.5px] leading-[1.75] text-[#3B2D24]">
            {PROFILE.fullBio}
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section aria-labelledby="skills-heading">
        <div className="flex items-center gap-2 mb-4">
          <Wrench className="w-4 h-4 text-[#6F5849]" />
          <h3
            id="skills-heading"
            className="font-serif text-xl text-[#3B2D24]"
          >
            Technical Skills &amp; Tools
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/75 p-5"
            >
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-[#8C735B] mb-3">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md border border-[#A78B71]/30 bg-[#F6EBCE]/70 text-[12px] text-[#3B2D24] hover:border-[#6F5849]/60 hover:bg-[#E5BF89]/35 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Languages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section
          aria-labelledby="education-heading"
          className="rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/75 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-[#6F5849]" />
            <h3
              id="education-heading"
              className="font-serif text-xl text-[#3B2D24]"
            >
              Education
            </h3>
          </div>
          <ul className="space-y-3.5">
            {EDUCATION.map((item) => (
              <li
                key={item.level}
                className="border-l-2 border-[#E5BF89] pl-3.5"
              >
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#8C735B]">
                  {item.level}
                </span>
                <span className="block text-[13.5px] font-medium text-[#3B2D24] mt-0.5">
                  {item.institution}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="languages-heading"
          className="rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/75 p-5 self-start"
        >
          <div className="flex items-center gap-2 mb-4">
            <Languages className="w-4 h-4 text-[#6F5849]" />
            <h3
              id="languages-heading"
              className="font-serif text-xl text-[#3B2D24]"
            >
              Languages
            </h3>
          </div>
          <ul className="space-y-3">
            {LANGUAGES.map((lang) => (
              <li
                key={lang.name}
                className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-[#A78B71]/20"
              >
                <span className="text-[13.5px] font-medium text-[#3B2D24]">
                  {lang.name}
                </span>
                <span className="text-[12px] text-[#6F5849]">
                  {lang.proficiency}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
