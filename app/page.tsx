import { OsShell } from "@/components/os/os-shell";
import { NekoGuide } from "@/components/neko/neko-guide";
import { profile } from "@/data/profile";
import { projects as staticProjects } from "@/data/projects";
import { getProjects } from "@/lib/github";

// Re-pull live GitHub metadata (last push, stars, live demo) at most once an hour.
export const revalidate = 3600;

export default async function Page() {
  const { projects } = await getProjects();

  return (
    <>
      <NekoGuide />
      <OsShell projects={projects} />
      {/* Without JavaScript the computer cannot start, so this is the whole portfolio in plain HTML. */}
      <noscript>
        <main style={{ maxWidth: "46rem", margin: "0 auto", padding: "2rem 1.25rem", color: "#fff", background: "#0a1a4a", minHeight: "100dvh", position: "relative", zIndex: 900 }}>
          <h1>{profile.name}</h1>
          <p>{profile.tagline}</p>
          <p>{profile.bio}</p>
          <p>
            <a style={{ color: "#9cc2ff" }} href={profile.socials.github}>GitHub</a> ·{" "}
            <a style={{ color: "#9cc2ff" }} href={profile.socials.linkedin}>LinkedIn</a> ·{" "}
            <a style={{ color: "#9cc2ff" }} href={profile.socials.email}>{profile.email}</a>
          </p>
          <h2>Projects</h2>
          <ul>
            {staticProjects.map((p) => (
              <li key={p.repo}>
                <a style={{ color: "#9cc2ff" }} href={p.github}>{p.name}</a>: {p.summary}
              </li>
            ))}
          </ul>
        </main>
      </noscript>
    </>
  );
}
