import { NextRequest, NextResponse } from "next/server";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

interface GitHubUserResponse {
  followers?: number;
  public_repos?: number;
}

export async function GET(request: NextRequest) {
  const username = request.nextUrl.searchParams.get("username")?.trim();

  if (!username || !/^[a-zA-Z0-9-]+$/.test(username)) {
    return NextResponse.json(
      { error: "Invalid GitHub username" },
      { status: 400 }
    );
  }

  try {
    const [contribRes, userRes] = await Promise.all([
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
        {
          next: { revalidate: 3600 },
          headers: {
            Accept: "application/json",
          },
        }
      ),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        next: { revalidate: 3600 },
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-alif",
        },
      }).catch(() => null),
    ]);

    if (!contribRes.ok) {
      throw new Error(`Upstream returned ${contribRes.status}`);
    }

    const data = (await contribRes.json()) as JogruberResponse;
    const contributions = Array.isArray(data.contributions)
      ? data.contributions
      : [];

    const total =
      typeof data.total?.lastYear === "number"
        ? data.total.lastYear
        : contributions.reduce((sum, day) => sum + (day.count || 0), 0);

    let followers: number | null = null;
    let publicRepos: number | null = null;
    if (userRes && userRes.ok) {
      const userData = (await userRes.json()) as GitHubUserResponse;
      if (typeof userData.followers === "number") {
        followers = userData.followers;
      }
      if (typeof userData.public_repos === "number") {
        publicRepos = userData.public_repos;
      }
    }

    return NextResponse.json(
      {
        username,
        total,
        contributions,
        followers,
        publicRepos,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        username,
        total: null,
        contributions: [],
        followers: null,
        publicRepos: null,
        error: "Unable to fetch live GitHub contributions right now",
      },
      { status: 200 }
    );
  }
}
