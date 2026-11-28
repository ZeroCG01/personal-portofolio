"use client";

import React, { useEffect, useMemo, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsPayload {
  username: string;
  total: number | null;
  contributions: ContributionDay[];
}

export interface GitHubContributionsProps {
  githubUrl: string;
}

// Monochrome grayscale ramp matching zickrian.dev screenshot
const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#17171a]",
  1: "bg-[#3a3a40]",
  2: "bg-[#6d6d76]",
  3: "bg-[#a6a6b0]",
  4: "bg-[#f4f4f5]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function extractUsername(githubUrl: string): string {
  try {
    const { pathname } = new URL(githubUrl);
    const parts = pathname.split("/").filter(Boolean);
    return parts[0] || "ZeroCG01";
  } catch {
    return "ZeroCG01";
  }
}

function formatDateLabel(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  return `${MONTH_NAMES[(m - 1) % 12]} ${d}, ${y}`;
}

export function GitHubContributions({ githubUrl }: GitHubContributionsProps) {
  const username = useMemo(() => extractUsername(githubUrl), [githubUrl]);
  const [data, setData] = useState<ContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch(`/api/github-contributions?username=${encodeURIComponent(username)}`)
      .then((res) => res.json())
      .then((json: ContributionsPayload) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setData({ username, total: null, contributions: [] });
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [username]);

  // Organize flat daily contributions into columns of 7 days (Sunday..Saturday)
  const { weeks, monthLabels } = useMemo(() => {
    const days = data?.contributions ?? [];
    if (days.length === 0) {
      // Build empty 53-week placeholder structure when loading/unavailable
      const emptyWeeks: (ContributionDay | null)[][] = Array.from(
        { length: 52 },
        () => Array.from({ length: 7 }, () => null)
      );
      return { weeks: emptyWeeks, monthLabels: [] as { col: number; label: string }[] };
    }

    const padded: (ContributionDay | null)[] = [];
    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const firstDow = firstDate.getUTCDay(); // 0=Sun..6=Sat
    for (let i = 0; i < firstDow; i++) {
      padded.push(null);
    }
    for (const day of days) {
      padded.push(day);
    }
    while (padded.length % 7 !== 0) {
      padded.push(null);
    }

    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstRealDay = week.find((d) => d !== null);
      if (!firstRealDay) return;
      const month = Number(firstRealDay.date.split("-")[1]) - 1;
      if (month !== lastMonth) {
        // Avoid crowded label right next to previous month
        const prev = labels[labels.length - 1];
        if (!prev || colIdx - prev.col >= 3) {
          labels.push({ col: colIdx, label: MONTH_NAMES[month] });
        }
        lastMonth = month;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [data]);

  const weekCount = weeks.length || 52;

  return (
    <div
      className="mt-6 pt-5 border-t border-white/[0.08]"
      data-purpose="github-contributions"
    >
      {/* Horizontal scroll guard on very narrow mobile screens */}
      <div className="overflow-x-auto no-scrollbar pb-1">
        <div className="min-w-[560px]">
          {/* Month labels row aligned to week columns */}
          <div className="relative h-5 mb-1.5 text-[12px] text-zinc-400 select-none">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.col}`}
                style={{ left: `${(m.col / weekCount) * 100}%` }}
                className="absolute top-0"
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* 52-53 columns x 7 rows grayscale contribution grid */}
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
            }}
            onMouseLeave={() => setHovered(null)}
          >
            {weeks.map((week, colIdx) => (
              <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
                {week.map((day, rowIdx) => {
                  if (!day) {
                    return (
                      <div
                        key={rowIdx}
                        className={`aspect-square rounded-[2px] ${
                          loading
                            ? "bg-[#17171a] animate-pulse"
                            : "bg-transparent"
                        }`}
                      />
                    );
                  }

                  const levelClass = LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0];
                  return (
                    <div
                      key={day.date}
                      onMouseEnter={() => setHovered(day)}
                      title={`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatDateLabel(day.date)}`}
                      className={`aspect-square rounded-[2px] ${levelClass} hover:ring-1 hover:ring-white/70 transition-shadow cursor-default`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer row: total count / hover info on left + Less [][][][][] More legend on right */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-zinc-400">
        <div className="min-h-[20px]">
          {hovered ? (
            <span className="text-zinc-300">
              <span className="font-semibold text-white">
                {hovered.count === 0 ? "No" : hovered.count}
              </span>{" "}
              {hovered.count === 1 ? "contribution" : "contributions"} on{" "}
              <span className="font-mono text-[12.5px] text-zinc-400">
                {formatDateLabel(hovered.date)}
              </span>
            </span>
          ) : loading ? (
            <span className="text-zinc-500">Loading GitHub activity...</span>
          ) : data && data.total !== null ? (
            <span>
              <span className="text-zinc-200 font-medium">
                {data.total.toLocaleString()}
              </span>{" "}
              contributions on{" "}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline underline-offset-4 decoration-zinc-500 hover:decoration-white transition-colors"
              >
                GitHub
              </a>
              .
            </span>
          ) : (
            <span>
              View activity on{" "}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-100 underline underline-offset-4 decoration-zinc-500 hover:decoration-white transition-colors"
              >
                GitHub
              </a>
              .
            </span>
          )}
        </div>

        {/* Less [][][][][] More grayscale legend */}
        <div className="flex items-center gap-1.5 text-[12.5px] text-zinc-400 select-none">
          <span>Less</span>
          <div className="flex items-center gap-[3px]">
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
