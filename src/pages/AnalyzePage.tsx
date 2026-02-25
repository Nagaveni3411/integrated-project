import { useState } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "../state/PlatformContext";

export function AnalyzePage() {
  const { state, analyzeJob, addResumeSkill } = usePlatform();
  const [selectedJob, setSelectedJob] = useState(state.jobMatches[0]?.id ?? "");

  const analysis = state.jdAnalyses.find((item) => item.jobId === selectedJob);

  return (
    <section className="stack">
      <h1>JD Analyzer + Round Mapping</h1>

      <article className="surface">
        <h2>Select Job</h2>
        <select value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)}>
          {state.jobMatches.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} - {job.company}
            </option>
          ))}
        </select>
        <div className="hero-actions">
          <button className="btn" onClick={() => selectedJob && analyzeJob(selectedJob)}>
            Analyze and Sync
          </button>
          <Link className="btn ghost" to="/resume">
            Open Resume Builder
          </Link>
        </div>
      </article>

      <article className="surface">
        <h2>Analysis Result</h2>
        {!analysis ? (
          <p>No analysis yet. Run "Analyze and Sync" for the selected role.</p>
        ) : (
          <>
            <p>Alignment Score: {analysis.alignmentScore}</p>
            <p>Extracted Skills: {analysis.extractedSkills.join(", ")}</p>
            <p>Missing Skills: {analysis.missingSkills.length ? analysis.missingSkills.join(", ") : "None"}</p>
            <div className="chip-row">
              {analysis.missingSkills.map((skill) => (
                <button key={skill} onClick={() => addResumeSkill(skill)}>
                  Add "{skill}" to Resume
                </button>
              ))}
            </div>
          </>
        )}
      </article>
    </section>
  );
}
