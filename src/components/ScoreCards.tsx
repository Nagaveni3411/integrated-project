import type { ReadinessScore } from "../types";

export function ScoreCards({ score }: { score: ReadinessScore }) {
  const cards = [
    { label: "Placement Score", value: score.total },
    { label: "Job Match Quality", value: score.jobMatchQuality },
    { label: "JD Skill Alignment", value: score.jdSkillAlignment },
    { label: "Resume ATS", value: score.resumeAts },
    { label: "Application Progress", value: score.applicationProgress },
    { label: "Practice Completion", value: score.practiceCompletion },
  ];

  return (
    <section className="card-grid">
      {cards.map((card) => (
        <article className="stat-card" key={card.label}>
          <p>{card.label}</p>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  );
}
