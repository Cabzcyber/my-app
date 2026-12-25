"use client";

import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import RightSlideDrawer from "./RightSlideDrawer";
import { CertificationItem } from "@/data/portfolio";

interface CertificationDrawerProps {
  cert: CertificationItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificationDrawer({
  cert,
  isOpen,
  onClose,
}: CertificationDrawerProps) {
  return (
    <RightSlideDrawer
      isOpen={isOpen && Boolean(cert)}
      onClose={onClose}
      titleId="cert-drawer-title"
      title={cert?.title ?? ""}
      closeLabel="Close certificate drawer"
      badge={
        cert ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#6F5849] text-[#F6EBCE] text-[11px] font-medium">
            <Award className="w-3 h-3" />
            {cert.issuer}
          </span>
        ) : null
      }
      meta="Verified Credential"
      footerAction={
        cert ? (
          <a
            href={cert.image}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6F5849] text-[#F6EBCE] text-[13px] font-medium hover:bg-[#5E493C] transition-colors"
          >
            <span>Open Full Image</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : null
      }
    >
      {cert && (
        <>
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#A78B71]/30 bg-[#EFE2C1]/65">
            <Image
              src={cert.image}
              alt={cert.title}
              fill
              sizes="(max-width: 640px) 100vw, 480px"
              className="object-contain p-3"
            />
          </div>

          <div>
            <h3 className="text-[11.5px] font-mono uppercase tracking-wider text-[#8C735B] mb-1.5">
              Credential Summary
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#3B2D24]">
              {cert.caption}
            </p>
          </div>

          <div className="rounded-xl border border-[#A78B71]/30 bg-[#F6EBCE]/70 p-4">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#8C735B]">
              Issuing Organization
            </span>
            <span className="block text-[14px] font-medium text-[#3B2D24] mt-0.5">
              {cert.issuer}
            </span>
          </div>
        </>
      )}
    </RightSlideDrawer>
  );
}
