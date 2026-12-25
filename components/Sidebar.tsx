"use client";

import { FileText, Mail } from "lucide-react";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./BrandIcons";
import ContactModal from "./ContactModal";
import GitHubActivityCard from "./GitHubActivityCard";
import { NavSection, PROFILE } from "@/data/portfolio";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  isContactOpen: boolean;
  onOpenContact: () => void;
  onToggleContact: () => void;
  onCloseContact: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience & Certs" },
  { id: "about", label: "About" },
];

export default function Sidebar({
  activeSection,
  onSelectSection,
  isContactOpen,
  onOpenContact,
  onToggleContact,
  onCloseContact,
}: SidebarProps) {
  const socialLinks = [
    {
      label: "LinkedIn Profile",
      href: PROFILE.socials.linkedin,
      Icon: LinkedinIcon,
      external: true,
    },
    {
      label: "GitHub Profile",
      href: PROFILE.socials.github,
      Icon: GithubIcon,
      external: true,
    },
    {
      label: "Facebook Profile",
      href: PROFILE.socials.facebook,
      Icon: FacebookIcon,
      external: true,
    },
    {
      label: "View Resume Document",
      href: PROFILE.resumeUrl,
      Icon: FileText,
      external: true,
    },
  ];

  return (
    <aside className="relative z-30 w-full lg:w-[320px] xl:w-[350px] lg:sticky lg:top-0 lg:self-start lg:h-screen lg:overflow-visible lg:shrink-0 bg-transparent flex flex-col justify-between gap-4 px-6 py-5 lg:px-8 lg:py-6">
      {/* Top: Identity + Navigation */}
      <div className="space-y-3.5">
        {/* Identity Header — Restored Organic SVG Blob Avatar + Large Editorial Name */}
        <div className="flex flex-col items-center text-center gap-2.5 w-full">
          <div className="w-[140px] h-[127px] xl:w-[155px] xl:h-[141px] mx-auto shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-69.145 -27.812 329.366 298.565"
              className="w-full h-full pointer-events-none"
              role="img"
              aria-label={`${PROFILE.firstName} ${PROFILE.lastName}`}
            >
              <defs>
                <pattern
                  id="profile-image"
                  x="-69.145"
                  y="-27.812"
                  width="329.366"
                  height="298.565"
                  patternUnits="userSpaceOnUse"
                >
                  <image
                    href={PROFILE.avatar}
                    x="15"
                    y="-5"
                    width="280"
                    height="280"
                    preserveAspectRatio="xMidYMin slice"
                  />
                </pattern>
                <filter
                  id="shape-fx"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="7"
                    floodColor="#3B2D24"
                    floodOpacity="0.18"
                  />
                </filter>
              </defs>
              <path
                d="M 119.250 -6.162 C 156.111 -7.812 147.117 48.104 178.381 21.619 C 209.646 48.104 161.021 106.622 203.371 95.050 C 240.221 106.622 225.230 201.141 197.236 219.786 C 169.241 201.141 131.220 219.403 101.650 250.753 C 63.280 219.403 83.255 187.145 -19.642 227.342 C -40.039 187.145 5.305 88.226 -49.145 113.750 C -38.695 88.226 -20.946 19.204 32.358 41.158 C 85.662 19.204 82.389 -7.812 119.250 -6.162 Z"
                fill="url(#profile-image)"
                stroke="#A78B71"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                filter="url(#shape-fx)"
              />
            </svg>
          </div>
          <div className="min-w-0 w-full">
            <h1 className="font-serif text-[2.1rem] xl:text-[2.35rem] leading-[1.04] tracking-[-0.02em] text-[#3B2D24] font-normal text-center">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block">{PROFILE.lastName}</span>
            </h1>
          </div>
        </div>

        {/* Short Bio */}
        <p className="text-[13.5px] leading-[1.6] text-[#6F5849]">
          A{" "}
          <strong className="font-semibold text-[#3B2D24]">
            Full Stack Developer
          </strong>{" "}
          who designs and develops innovative and useful software apps,
          contributing to businesses and agencies to increase profits through my
          developed software products and websites.
        </p>

        {/* Vertical Navigation (Desktop) / Horizontal Pills (Mobile) */}
        <nav aria-label="Primary sections" className="pt-1">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex items-center gap-2.5 px-3.5 py-1.5 lg:px-0 lg:py-1 rounded-full lg:rounded-none text-[13.5px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#6F5849] text-[#F6EBCE] lg:bg-transparent lg:text-[#3B2D24] font-medium"
                        : "bg-transparent text-[#8C735B] hover:text-[#3B2D24] border border-[#A78B71]/35 lg:border-0"
                    }`}
                  >
                    <span
                      className={`hidden lg:inline-block w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? "bg-[#E5BF89] ring-2 ring-[#6F5849]/35 scale-100 opacity-100"
                          : "bg-[#A78B71] scale-75 opacity-0 group-hover:opacity-45"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Middle: Live GitHub Commit Tiles (equally spaced between nav and bottom dock) */}
      <div className="w-full my-auto py-2 lg:py-0">
        <GitHubActivityCard />
      </div>

      {/* Bottom: Resume & Contact CTAs + Social Icon Dock */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-9 px-4 rounded-lg border border-[#A78B71]/45 bg-transparent text-[13px] font-medium text-[#3B2D24] hover:border-[#6F5849] hover:bg-[#FAF3DF]/60 transition-all"
          >
            Resume
          </a>
          <div className="relative">
            <button
              type="button"
              onClick={onToggleContact}
              aria-expanded={isContactOpen}
              className="w-full inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[#6F5849] text-[13px] font-medium text-[#F6EBCE] hover:bg-[#5E493C] transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_6px_rgba(59,45,36,0.2)]"
            >
              Contact
            </button>

            <ContactModal isOpen={isContactOpen} onClose={onCloseContact} />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Send Email"
            title="Send Email"
            className="h-9 rounded-lg border border-[#A78B71]/35 bg-transparent flex items-center justify-center text-[#6F5849] hover:text-[#3B2D24] hover:border-[#6F5849]/60 hover:bg-[#FAF3DF]/55 transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4" />
          </button>
          {socialLinks.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="h-9 rounded-lg border border-[#A78B71]/35 bg-transparent flex items-center justify-center text-[#6F5849] hover:text-[#3B2D24] hover:border-[#6F5849]/60 hover:bg-[#FAF3DF]/55 transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
