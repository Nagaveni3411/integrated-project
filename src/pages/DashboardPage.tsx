import { Link } from "react-router-dom";
import { ScoreCards } from "../components/ScoreCards";
import { usePlatform } from "../state/PlatformContext";

export function DashboardPage() {
  const { state } = usePlatform();

  const topJobs = [...state.jobMatches].sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  const weakSkills = [...new Set(state.jdAnalyses.flatMap((a) => a.missingSkills))];
  const nextAction = weakSkills.length
    ? `Add missing skills to resume: ${weakSkills.slice(0, 3).join(", ")}`
    : "Analyze one more JD and update application stages.";

  return (
    <section className="stack">
      <h1>Unified Dashboard</h1>
      <ScoreCards score={state.readinessScore} />

      <article className="surface">
        <h2>Daily Job Matches (Top 5)</h2>
        <ul>
          {topJobs.map((job) => (
            <li key={job.id}>
              {job.title} at {job.company} - Match {job.matchScore}
            </li>
          ))}
        </ul>
      </article>

      <article className="surface">
        <h2>Alerts</h2>
        <ul>
          {state.resumeData.atsScore < 70 && <li>Resume score below 70</li>}
          {weakSkills.length > 0 && <li>Missing skills found in JD: {weakSkills.join(", ")}</li>}
          {state.applications.length === 0 && <li>No active application movement yet</li>}
        </ul>
        <p>Next action: {nextAction}</p>
        <Link className="btn" to="/analyze">
          Continue Pipeline
        </Link>
      </article>
    </section>
  );
}
