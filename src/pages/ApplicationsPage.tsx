import type { ApplicationStage } from "../types";
import { usePlatform } from "../state/PlatformContext";

const stages: ApplicationStage[] = [
  "Saved",
  "Applied",
  "Interview Scheduled",
  "Interview Completed",
  "Offer",
  "Rejected",
];

export function ApplicationsPage() {
  const { state, updateApplicationStage } = usePlatform();

  return (
    <section className="stack">
      <h1>Application Pipeline</h1>
      <article className="surface">
        <p>Each tracked job can move through stages and contributes to central readiness score.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job</th>
                <th>Company</th>
                <th>Stage</th>
              </tr>
            </thead>
            <tbody>
              {state.jobMatches.map((job) => {
                const existing = state.applications.find((app) => app.jobId === job.id);
                return (
                  <tr key={job.id}>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>
                      <select
                        value={existing?.stage ?? "Saved"}
                        onChange={(e) => updateApplicationStage(job.id, e.target.value as ApplicationStage)}
                      >
                        {stages.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
