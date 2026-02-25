import { useState } from "react";
import type { FormEvent } from "react";
import { usePlatform } from "../state/PlatformContext";

export function ResumePage() {
  const { state, addResumeSkill, setAtsScore } = usePlatform();
  const [skillInput, setSkillInput] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    addResumeSkill(skillInput);
    setSkillInput("");
  };

  return (
    <section className="stack">
      <h1>Resume Builder + ATS Scoring</h1>

      <article className="surface">
        <h2>Profile</h2>
        <p>{state.resumeData.headline}</p>
        <p>Last Updated: {new Date(state.resumeData.lastUpdated).toLocaleString()}</p>
      </article>

      <article className="surface">
        <h2>ATS Score</h2>
        <label htmlFor="ats">Current ATS: {state.resumeData.atsScore}</label>
        <input
          id="ats"
          type="range"
          min={0}
          max={100}
          value={state.resumeData.atsScore}
          onChange={(e) => setAtsScore(Number(e.target.value))}
        />
      </article>

      <article className="surface">
        <h2>Skills</h2>
        <form className="form-grid" onSubmit={onSubmit}>
          <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="Add new skill" />
          <button className="btn" type="submit">
            Add Skill
          </button>
        </form>
        <div className="chip-row">
          {state.resumeData.skills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}
