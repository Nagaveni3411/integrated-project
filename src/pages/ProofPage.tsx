import { usePlatform } from "../state/PlatformContext";

const check = (value: boolean) => (value ? "Working" : "Pending");

export function ProofPage() {
  const { state } = usePlatform();

  const hasJobs = state.jobMatches.length > 0;
  const hasAnalysis = state.jdAnalyses.length > 0;
  const hasResume = state.resumeData.skills.length > 0;
  const hasDashboard = state.readinessScore.total > 0;
  const hasApplications = state.applications.length > 0;

  return (
    <section className="stack">
      <h1>Final Ship + Platform Proof</h1>
      <article className="surface">
        <ul>
          <li>Job Tracker: {check(hasJobs)}</li>
          <li>JD Analyzer: {check(hasAnalysis)}</li>
          <li>Resume Builder: {check(hasResume)}</li>
          <li>Unified Dashboard: {check(hasDashboard)}</li>
          <li>Application Pipeline: {check(hasApplications)}</li>
          <li>Placement Score visible: {check(state.readinessScore.total >= 0)}</li>
        </ul>
      </article>
    </section>
  );
}
