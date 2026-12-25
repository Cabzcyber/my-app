"use client";

import { useEffect, useRef, useState } from "react";
import { CertificationItem, NavSection, ProjectItem } from "@/data/portfolio";
import Sidebar from "./Sidebar";
import WorkGrid from "./WorkGrid";
import ExperienceCertsView from "./ExperienceCertsView";
import AboutView from "./AboutView";
import ProjectModal from "./ProjectModal";
import CertificationDrawer from "./CertificationDrawer";

const SECTION_ORDER: NavSection[] = ["work", "experience", "about"];

type ActiveDrawer =
  | { type: "project"; item: ProjectItem }
  | { type: "cert"; item: CertificationItem }
  | null;

export default function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<NavSection>("work");
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [containerHeight, setContainerHeight] = useState<number | null>(null);

  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIndex = SECTION_ORDER.indexOf(activeSection);

  useEffect(() => {
    const activePanel = panelRefs.current[activeIndex];
    if (!activePanel) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setContainerHeight(
        Math.ceil(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height)
      );
    });

    observer.observe(activePanel);
    return () => observer.disconnect();
  }, [activeIndex]);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenProject = (project: ProjectItem) => {
    setActiveDrawer({ type: "project", item: project });
    setIsDrawerOpen(true);
  };

  const handleOpenCert = (cert: CertificationItem) => {
    setActiveDrawer({ type: "cert", item: cert });
    setIsDrawerOpen(true);
  };

  const slides: { id: NavSection; content: React.ReactNode }[] = [
    {
      id: "work",
      content: <WorkGrid onSelectProject={handleOpenProject} />,
    },
    {
      id: "experience",
      content: <ExperienceCertsView onSelectCert={handleOpenCert} />,
    },
    {
      id: "about",
      content: <AboutView />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Sticky Rail */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        isContactOpen={isContactOpen}
        onOpenContact={() => setIsContactOpen(true)}
        onToggleContact={() => setIsContactOpen((prev) => !prev)}
        onCloseContact={() => setIsContactOpen(false)}
      />

      {/* Right Scrollable Main Canvas — Continuous Horizontal Carousel */}
      <main className="flex-1 min-w-0 px-5 py-7 sm:px-8 lg:px-12 lg:py-10">
        <div className="max-w-6xl mx-auto">
          <div
            className="overflow-hidden -mx-2 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={
              containerHeight !== null
                ? { height: `${containerHeight}px` }
                : undefined
            }
          >
            <div
              className="flex items-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`w-full shrink-0 px-2 pb-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-45 scale-[0.985] pointer-events-none"
                    }`}
                  >
                    {slide.content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Shared Right Slide-Over Drawers */}
      <ProjectModal
        project={activeDrawer?.type === "project" ? activeDrawer.item : null}
        isOpen={isDrawerOpen && activeDrawer?.type === "project"}
        onClose={() => setIsDrawerOpen(false)}
      />
      <CertificationDrawer
        cert={activeDrawer?.type === "cert" ? activeDrawer.item : null}
        isOpen={isDrawerOpen && activeDrawer?.type === "cert"}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
