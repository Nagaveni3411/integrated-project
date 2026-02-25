import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "../state/PlatformContext";

export function JobsPage() {
  const { state, addJob, analyzeJob, updateApplicationStage } = usePlatform();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [matchScore, setMatchScore] = useState(70);
  const [skills, setSkills] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !company.trim()) return;

    addJob({
      title: title.trim(),
      company: company.trim(),
      location: location.trim() || "Remote",
      matchScore,
      requiredSkills: skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setTitle("");
    setCompany("");
    setLocation("");
    setSkills("");
    setMatchScore(70);
  };

  return (
    <section className="stack">
      <h1>Job Intelligence Engine</h1>

      <article className="surface">
        <h2>Add Job Match</h2>
        <form className="form-grid" onSubmit={onSubmit}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role title" />
          <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
          <input
            type="number"
            min={0}
            max={100}
            value={matchScore}
            onChange={(e) => setMatchScore(Number(e.target.value))}
            placeholder="Match score"
          />
          <input
            className="full"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Required skills (comma separated)"
          />
          <button className="btn full" type="submit">
            Save Job
          </button>
        </form>
      </article>

      <article className="surface">
        <h2>Saved Jobs</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Company</th>
                <th>Match</th>
                <th>Required Skills</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {state.jobMatches.map((job) => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.matchScore}</td>
                  <td>{job.requiredSkills.join(", ")}</td>
                  <td className="row-actions">
                    <button onClick={() => analyzeJob(job.id)}>Analyze JD</button>
                    <button onClick={() => updateApplicationStage(job.id, "Saved")}>Track</button>
                    <Link to="/applications">Pipeline</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
