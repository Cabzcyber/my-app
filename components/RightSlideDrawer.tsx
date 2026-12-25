"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface RightSlideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  badge?: React.ReactNode;
  meta?: string;
  closeLabel?: string;
  footerAction?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Reusable right-side slide-over drawer with unblurred background visibility.
 */
export default function RightSlideDrawer({
  isOpen,
  onClose,
  titleId,
  title,
  badge,
  meta,
  closeLabel = "Close drawer",
  footerAction,
  children,
}: RightSlideDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Transparent click-outside layer (no blur, keeps background sharp & visible) */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen
            ? "bg-transparent pointer-events-auto"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Right-Side Slide-Over Drawer */}
      <aside
        role="dialog"
        aria-modal="false"
        aria-hidden={!isOpen}
        aria-labelledby={title ? titleId : undefined}
        className={`fixed inset-y-3 right-3 sm:inset-y-4 sm:right-4 z-50 w-[calc(100%-1.5rem)] sm:w-[440px] lg:w-[480px] rounded-2xl border border-[#A78B71]/45 bg-[#FAF3DF] shadow-[-16px_10px_40px_rgba(59,45,36,0.14)] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "translate-x-[calc(100%+2rem)] opacity-0 pointer-events-none"
        }`}
      >
        {title && (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#A78B71]/25 shrink-0">
              <div>
                {(badge || meta) && (
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {badge}
                    {meta && (
                      <span className="text-[11.5px] font-mono text-[#8C735B]">
                        {meta}
                      </span>
                    )}
                  </div>
                )}
                <h2
                  id={titleId}
                  className="font-serif text-xl sm:text-[1.4rem] leading-snug text-[#3B2D24]"
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="p-1.5 rounded-lg border border-[#A78B71]/35 text-[#6F5849] hover:text-[#3B2D24] hover:bg-[#EFE2C1] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {children}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#A78B71]/25 bg-[#F2E5C3]/55 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#A78B71]/40 bg-[#FAF3DF] text-[13px] font-medium text-[#6F5849] hover:text-[#3B2D24] transition-colors cursor-pointer"
              >
                Close
              </button>
              {footerAction}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
