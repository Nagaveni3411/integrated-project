import type { ApplicationRecord, JDAnalysis, JobMatch, ReadinessScore, ResumeData } from "../types";

const stageWeight: Record<ApplicationRecord["stage"], number> = {
  Saved: 20,
  Applied: 45,
  "Interview Scheduled": 70,
  "Interview Completed": 80,
  Offer: 100,
  Rejected: 30,
};

const round = (value: number) => Math.round(value);

export function computeReadiness({
  jobs,
  analyses,
  applications,
  resume,
}: {
  jobs: JobMatch[];
  analyses: JDAnalysis[];
  applications: ApplicationRecord[];
  resume: ResumeData;
}): ReadinessScore {
  const jobMatchQuality = jobs.length
    ? round(jobs.reduce((sum, job) => sum + job.matchScore, 0) / jobs.length)
    : 0;

  const jdSkillAlignment = analyses.length
    ? round(analyses.reduce((sum, a) => sum + a.alignmentScore, 0) / analyses.length)
    : 0;

  const resumeAts = resume.atsScore;

  const applicationProgress = applications.length
    ? round(applications.reduce((sum, app) => sum + stageWeight[app.stage], 0) / applications.length)
    : 0;

  const recentSkills = analyses.flatMap((a) => a.missingSkills);
  const uniqueMissing = [...new Set(recentSkills)];
  const coveredCount = uniqueMissing.filter((skill) => resume.skills.includes(skill)).length;
  const practiceCompletion = uniqueMissing.length
    ? round((coveredCount / uniqueMissing.length) * 100)
    : resume.skills.length
      ? 100
      : 0;

  const total = round(
    jobMatchQuality * 0.3 +
      jdSkillAlignment * 0.25 +
      resumeAts * 0.25 +
      applicationProgress * 0.1 +
      practiceCompletion * 0.1,
  );

  return {
    total,
    jobMatchQuality,
    jdSkillAlignment,
    resumeAts,
    applicationProgress,
    practiceCompletion,
  };
}
