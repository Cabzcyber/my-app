"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ChevronDown, Maximize2 } from "lucide-react";
import {
  CERTIFICATIONS,
  CertificationItem,
  EXPERIENCES,
} from "@/data/portfolio";

interface ExperienceCertsViewProps {
  onSelectCert?: (cert: CertificationItem) => void;
}

export default function ExperienceCertsView({
  onSelectCert,
}: ExperienceCertsViewProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(["pickarre"]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-12">
      {/* Experience Section */}
      <section aria-labelledby="experience-heading">
        <div className="mb-6">
          <h2
            id="experience-heading"
            className="font-serif text-2xl sm:text-[1.75rem] text-[#3B2D24] tracking-tight"
          >
            Experience
          </h2>
          <p className="text-[13.5px] text-[#8C735B] mt-1">
            Leadership roles, campus developer advocacy, and hands-on systems servicing.
          </p>
        </div>

        <ol className="relative border-l border-[#A78B71]/40 ml-2.5 pl-6 space-y-6">
          {EXPERIENCES.map((exp) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <li key={exp.id} className="relative">
                {/* Timeline Dot */}
                <span
                  className="absolute -left-[31px] top-5 w-3 h-3 rounded-full bg-[#E5BF89] border-2 border-[#6F5849] ring-4 ring-[#F6EBCE]"
                  aria-hidden="true"
                />

                <div className="rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/75 p-5 shadow-[0_2px_10px_rgba(59,45,36,0.04)]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-[16px] font-semibold text-[#3B2D24]">
                      {exp.title}
                    </h3>
                    <span className="text-[11.5px] font-mono text-[#8C735B] shrink-0">
                      {exp.date}
                    </span>
                  </div>

                  <p className="text-[13.5px] font-medium text-[#6F5849] mt-0.5">
                    {exp.company}
                  </p>
                  {exp.location && (
                    <p className="text-[12px] text-[#8C735B] mt-0.5">
                      {exp.location}
                    </p>
                  )}

                  {exp.description && (
                    <p className="text-[13.5px] leading-relaxed text-[#6F5849] mt-3">
                      {exp.description}
                    </p>
                  )}

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#A78B71]/35 bg-[#F6EBCE]/85 text-[12px] font-medium text-[#6F5849] hover:border-[#6F5849] hover:text-[#3B2D24] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? "Hide skills" : "See skills"}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#A78B71]/20">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-md border border-[#A78B71]/30 bg-[#FAF3DF] text-[11.5px] text-[#3B2D24]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Certifications Section */}
      <section aria-labelledby="certifications-heading">
        <div className="mb-6">
          <h2
            id="certifications-heading"
            className="font-serif text-2xl sm:text-[1.75rem] text-[#3B2D24] tracking-tight"
          >
            Certifications
          </h2>
          <p className="text-[13.5px] text-[#8C735B] mt-1">
            Verified credentials in cybersecurity, IT support, and computer systems servicing. Click any certificate to inspect.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelectCert?.(cert)}
              className="group text-left rounded-2xl border border-[#A78B71]/30 bg-[#FAF3DF]/75 overflow-hidden shadow-[0_2px_10px_rgba(59,45,36,0.04)] hover:shadow-[0_12px_24px_rgba(59,45,36,0.1)] hover:border-[#6F5849]/50 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative w-full h-48 bg-[#EFE2C1]/65 border-b border-[#A78B71]/20 overflow-hidden">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#FAF3DF]/90 border border-[#A78B71]/35 text-[#6F5849] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-md bg-[#6F5849] text-[#F6EBCE] text-[10.5px] font-medium mb-2">
                  <Award className="w-3 h-3" />
                  {cert.issuer}
                </span>
                <h3 className="text-[14.5px] font-semibold text-[#3B2D24]">
                  {cert.title}
                </h3>
                <p className="text-[12.5px] text-[#6F5849] leading-relaxed mt-1">
                  {cert.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
