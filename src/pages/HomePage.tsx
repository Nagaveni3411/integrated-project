import { Link } from "react-router-dom";
import { usePlatform } from "../state/PlatformContext";

export function HomePage() {
  const { state } = usePlatform();

  return (
    <section className="stack">
      <div className="hero">
        <h1>The Placement Suite</h1>
        <p>
          One pipeline for job discovery, JD analysis, resume optimization, application tracking, and readiness
          growth.
        </p>
        <div className="hero-actions">
          <Link className="btn" to="/jobs">
            Start with Jobs
          </Link>
          <Link className="btn ghost" to="/dashboard">
            View Dashboard
          </Link>
        </div>
      </div>

      <article className="surface">
        <h2>Architecture Summary</h2>
        <p>Routes: `/`, `/jobs`, `/analyze`, `/resume`, `/applications`, `/dashboard`, `/settings`, `/proof`</p>
        <p>Global user object:</p>
        <pre className="code-block">{`{
  preferences,
  resumeData,
  jobMatches,
  applications,
  jdAnalyses,
  readinessScore,
  lastActivity
}`}</pre>
        <p>
          Current snapshot: {state.jobMatches.length} jobs, {state.jdAnalyses.length} analyses,{" "}
          {state.applications.length} applications.
        </p>
      </article>
    </section>
  );
}
