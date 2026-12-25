"use client";

import { useState } from "react";
import { Activity, GitHubCalendar } from "react-github-calendar";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

const PARCHMENT_THEME = {
  light: [
    "#EAE0C3", // Level 0 (no commits)
    "#E5BF89", // Level 1 (palette gold)
    "#C9A172", // Level 2 (mid warm taupe)
    "#A78B71", // Level 3 (palette taupe)
    "#6F5849", // Level 4 (palette deep espresso)
  ],
};

function selectRecentWeeks(activities: Activity[], weeks = 18): Activity[] {
  const days = weeks * 7;
  if (activities.length <= days) return activities;
  const sliced = activities.slice(-days);
  // Align to the first Sunday so columns stay clean
  const firstSundayIdx = sliced.findIndex(
    (item) => new Date(`${item.date}T00:00:00`).getDay() === 0
  );
  return firstSundayIdx > 0 ? sliced.slice(firstSundayIdx) : sliced;
}

export default function GitHubActivityCard() {
  const [range, setRange] = useState<"18w" | "1y">("18w");

  return (
    <div className="rounded-xl border border-[#A78B71]/35 bg-[#FAF3DF]/50 p-3.5 space-y-2.5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#3B2D24] hover:text-[#6F5849] transition-colors min-w-0"
          title="View GitHub profile"
        >
          <GithubIcon className="w-3.5 h-3.5 text-[#6F5849] shrink-0" />
          <span className="truncate font-mono text-[11px]">
            @{PROFILE.githubUsername}
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#6F5849] animate-pulse shrink-0"
            title="Live GitHub contributions"
          />
          <ArrowUpRight className="w-3 h-3 text-[#8C735B] shrink-0" />
        </a>

        {/* Range Switcher */}
        <div
          className="inline-flex items-center rounded-md border border-[#A78B71]/30 bg-[#F6EBCE]/70 p-0.5 text-[10px] font-mono shrink-0"
          role="group"
          aria-label="Contribution range"
        >
          <button
            type="button"
            onClick={() => setRange("18w")}
            className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
              range === "18w"
                ? "bg-[#6F5849] text-[#F6EBCE]"
                : "text-[#8C735B] hover:text-[#3B2D24]"
            }`}
          >
            18W
          </button>
          <button
            type="button"
            onClick={() => setRange("1y")}
            className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
              range === "1y"
                ? "bg-[#6F5849] text-[#F6EBCE]"
                : "text-[#8C735B] hover:text-[#3B2D24]"
            }`}
          >
            1Y
          </button>
        </div>
      </div>

      {/* Live GitHub Contribution Tiles */}
      <div
        className={`github-calendar-wrap overflow-x-auto pb-0.5 text-[#6F5849] ${
          range === "18w" ? "flex justify-center" : ""
        }`}
      >
        <GitHubCalendar
          username={PROFILE.githubUsername}
          year="last"
          colorScheme="light"
          theme={PARCHMENT_THEME}
          blockSize={9}
          blockMargin={3}
          blockRadius={2}
          fontSize={10}
          showMonthLabels
          showColorLegend
          showTotalCount
          transformData={
            range === "18w"
              ? (data) => selectRecentWeeks(data, 18)
              : undefined
          }
          labels={{
            totalCount:
              range === "18w"
                ? "{{count}} commits · last 18w"
                : "{{count}} commits · last year",
            legend: {
              less: "Less",
              more: "More",
            },
          }}
          tooltips={{
            activity: {
              withArrow: true,
              text: (activity) =>
                `${activity.count} contribution${
                  activity.count === 1 ? "" : "s"
                } on ${activity.date}`,
            },
          }}
        />
      </div>
    </div>
  );
}
