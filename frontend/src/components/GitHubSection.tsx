import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaArrowRight } from "react-icons/fa";
import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

interface GitHubData {
  repos: Repo[];
  followers: number;
  publicRepos: number;
  fetchedAt: number;
}

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  CSS: "#563D7C",
};

const CACHE_KEY = "gh-cache-v1";
const CACHE_TTL = 30 * 60 * 1000; // 30 min, to stay well under GitHub's unauthenticated rate limit

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} mo ago`;
  return `${Math.floor(months / 12)} yr ago`;
}

function readCache(): GitHubData | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null") as GitHubData | null;
    return cached && Date.now() - cached.fetchedAt < CACHE_TTL ? cached : null;
  } catch {
    return null;
  }
}

function useGitHub(user: string) {
  const [data, setData] = useState<GitHubData | null>(readCache);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (readCache()) return;

    const ctrl = new AbortController();
    Promise.all([
      fetch(`https://api.github.com/users/${user}`, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : Promise.reject(r))),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }).then((r) =>
        r.ok ? r.json() : Promise.reject(r)
      ),
    ])
      .then(([u, repos]) => {
        const d: GitHubData = {
          repos: (repos as Repo[]).filter((r) => !r.fork),
          followers: u.followers,
          publicRepos: u.public_repos,
          fetchedAt: Date.now(),
        };
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(d));
        setData(d);
      })
      .catch((e) => {
        if (e?.name !== "AbortError") setError(true);
      });
    return () => ctrl.abort();
  }, [user]);

  return { data, error };
}

const GitHubSection = () => {
  const { data, error } = useGitHub(profile.githubUser);

  const stars = data?.repos.reduce((s, r) => s + r.stargazers_count, 0) ?? 0;
  const langCounts: Record<string, number> = {};
  data?.repos.forEach((r) => {
    if (r.language) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1;
  });
  const langTotal = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
  const recent = data?.repos.slice(0, 5) ?? [];

  return (
    <section id="github" className="py-5">
      <div className="container py-5">
        <SectionHeader
          eyebrow="04 · Live from GitHub"
          title="Open source"
          highlight="activity"
          subtitle="Pulled live from the GitHub API every time you visit."
        />

        {error ? (
          <div className="text-center" style={{ color: "var(--muted)" }}>
            Couldn't reach GitHub right now.{" "}
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-neon">
              View my profile directly →
            </a>
          </div>
        ) : (
          <div className="row g-4">
            <motion.div
              className="col-lg-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="project-card">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <img
                    src={`https://github.com/${profile.githubUser}.png?size=120`}
                    alt=""
                    width={56}
                    height={56}
                    className="rounded-circle"
                    style={{ border: "2px solid var(--accent-neon)" }}
                  />
                  <div>
                    <div className="fw-bold fs-5">{profile.name}</div>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="mono small text-neon text-decoration-none">
                      @{profile.githubUser}
                    </a>
                  </div>
                </div>

                <div className="row g-3 mb-4 text-center">
                  {[
                    { label: "Repos", value: data?.publicRepos },
                    { label: "Stars", value: data ? stars : undefined },
                    { label: "Followers", value: data?.followers },
                  ].map((s) => (
                    <div className="col-4" key={s.label}>
                      {s.value === undefined ? (
                        <div className="skeleton mx-auto" style={{ height: 32, width: 48 }} />
                      ) : (
                        <div className="stat-value">{s.value}</div>
                      )}
                      <div className="small mt-1" style={{ color: "var(--muted)" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="skill-group-title">Languages across repos</div>
                {data ? (
                  <>
                    <div className="lang-bar mb-3">
                      {langs.map(([l, c]) => (
                        <motion.div
                          key={l}
                          title={l}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(c / langTotal) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          style={{ background: LANG_COLORS[l] ?? "#888" }}
                        />
                      ))}
                    </div>
                    <div className="d-flex flex-wrap gap-3 small">
                      {langs.map(([l, c]) => (
                        <span key={l} className="d-inline-flex align-items-center gap-2" style={{ color: "var(--muted)" }}>
                          <span className="rounded-circle" style={{ width: 10, height: 10, background: LANG_COLORS[l] ?? "#888" }} />
                          {l} <span className="opacity-50">{Math.round((c / langTotal) * 100)}%</span>
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="skeleton" style={{ height: 10 }} />
                )}
              </div>
            </motion.div>

            <motion.div
              className="col-lg-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="project-card">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className="skill-group-title mb-0">Recently pushed</div>
                  <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="project-link small">
                    All repos <FaArrowRight size={11} />
                  </a>
                </div>
                {data
                  ? recent.map((r) => (
                      <a key={r.name} href={r.html_url} target="_blank" rel="noreferrer" className="repo-row">
                        <div className="text-truncate">
                          <div className="fw-semibold d-flex align-items-center gap-2">
                            <FaGithub className="opacity-50" /> {r.name}
                          </div>
                          {r.description && (
                            <div className="small text-truncate" style={{ color: "var(--muted)", maxWidth: 480 }}>
                              {r.description}
                            </div>
                          )}
                        </div>
                        <div className="d-flex align-items-center gap-3 small flex-shrink-0" style={{ color: "var(--muted)" }}>
                          {r.language && (
                            <span className="d-none d-sm-inline-flex align-items-center gap-1">
                              <span className="rounded-circle" style={{ width: 8, height: 8, background: LANG_COLORS[r.language] ?? "#888" }} />
                              {r.language}
                            </span>
                          )}
                          <span className="d-inline-flex align-items-center gap-1">
                            <FaStar size={11} /> {r.stargazers_count}
                          </span>
                          <span className="d-none d-md-inline-flex align-items-center gap-1">
                            <FaCodeBranch size={11} /> {r.forks_count}
                          </span>
                          <span className="mono" style={{ minWidth: 80, textAlign: "right" }}>
                            {timeAgo(r.pushed_at)}
                          </span>
                        </div>
                      </a>
                    ))
                  : Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton my-3" style={{ height: 40 }} />)}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GitHubSection;
