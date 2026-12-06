import { profile } from "@/data/profile";
import { projects as snapshot, type Project } from "@/data/projects";

type ApiRepo = {
  name: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
  pushed_at: string | null;
  stargazers_count: number;
  homepage: string | null;
  language: string | null;
};

export type ProjectsResult = {
  projects: Project[];
  /** "live" when GitHub's REST API answered, "snapshot" when we fell back to data/projects.ts. */
  source: "live" | "snapshot";
};

const ENDPOINT = `https://api.github.com/users/${profile.githubUsername}/repos?type=owner&sort=pushed&per_page=100`;

async function fetchRepos(): Promise<ApiRepo[] | null> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": `${profile.githubUsername}-portfolio`,
    };
    // Optional: a token lifts the unauthenticated 60-requests/hour limit on shared build IPs.
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetch(ENDPOINT, { headers, next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    return Array.isArray(data) ? (data as ApiRepo[]) : null;
  } catch {
    return null;
  }
}

function isUsableUrl(url: string | null): url is string {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * The curated project list with live metadata (last push, stars, live demo) from GitHub.
 * Curated copy always wins for wording; GitHub only supplies facts that go stale.
 */
export async function getProjects(): Promise<ProjectsResult> {
  const repos = await fetchRepos();
  if (!repos) return { projects: snapshot, source: "snapshot" };

  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

  const merged = snapshot.map<Project>((p) => {
    const repo = byName.get(p.repo.toLowerCase());
    // Never surface forks, archives or private repos, and fall back to the snapshot if one vanished.
    if (!repo || repo.fork || repo.private) return p;
    return {
      ...p,
      updated: repo.pushed_at ? repo.pushed_at.slice(0, 10) : p.updated,
      stars: repo.stargazers_count,
      live: isUsableUrl(repo.homepage) ? repo.homepage : p.live,
      language: repo.language ?? p.language,
    };
  });

  merged.sort((a, b) => b.updated.localeCompare(a.updated));
  return { projects: merged, source: "live" };
}
