import { createContext, useContext, useMemo, useState } from "react";
import { computeReadiness } from "../lib/scoring";
import type {
  ApplicationRecord,
  ApplicationStage,
  JDAnalysis,
  JobMatch,
  PlatformState,
  Preferences,
} from "../types";

const STORAGE_KEY = "placement_suite_state_v1";

const seedJobs: JobMatch[] = [
  {
    id: "job-1",
    title: "Frontend Developer Intern",
    company: "Acme Labs",
    location: "Bengaluru",
    matchScore: 82,
    requiredSkills: ["react", "typescript", "css", "git"],
    savedAt: new Date().toISOString(),
  },
  {
    id: "job-2",
    title: "SDE Trainee",
    company: "NovaByte",
    location: "Hyderabad",
    matchScore: 76,
    requiredSkills: ["javascript", "node", "sql", "oop"],
    savedAt: new Date().toISOString(),
  },
  {
    id: "job-3",
    title: "UI Engineer",
    company: "PixelMint",
    location: "Pune",
    matchScore: 89,
    requiredSkills: ["react", "figma", "design systems", "accessibility"],
    savedAt: new Date().toISOString(),
  },
];

const initialState: PlatformState = {
  preferences: {
    targetRole: "Frontend Developer",
    preferredLocations: ["Bengaluru", "Hyderabad"],
    dailyGoal: 3,
  },
  resumeData: {
    headline: "React developer with product-focused execution.",
    skills: ["react", "javascript", "css", "html", "git"],
    atsScore: 72,
    lastUpdated: new Date().toISOString(),
  },
  jobMatches: seedJobs,
  applications: [],
  jdAnalyses: [],
  readinessScore: {
    total: 0,
    jobMatchQuality: 0,
    jdSkillAlignment: 0,
    resumeAts: 0,
    applicationProgress: 0,
    practiceCompletion: 0,
  },
  lastActivity: new Date().toISOString(),
};

const recompute = (state: PlatformState): PlatformState => ({
  ...state,
  readinessScore: computeReadiness({
    jobs: state.jobMatches,
    analyses: state.jdAnalyses,
    applications: state.applications,
    resume: state.resumeData,
  }),
  lastActivity: new Date().toISOString(),
});

const loadState = (): PlatformState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return recompute(initialState);
    }

    return recompute(JSON.parse(raw) as PlatformState);
  } catch {
    return recompute(initialState);
  }
};

interface PlatformContextValue {
  state: PlatformState;
  addJob: (job: Omit<JobMatch, "id" | "savedAt">) => void;
  analyzeJob: (jobId: string) => void;
  addResumeSkill: (skill: string) => void;
  setAtsScore: (score: number) => void;
  updateApplicationStage: (jobId: string, stage: ApplicationStage) => void;
  updatePreferences: (prefs: Partial<Preferences>) => void;
  resetPlatform: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

const normalizeSkill = (skill: string) => skill.trim().toLowerCase();

const skillAlignment = (requiredSkills: string[], resumeSkills: string[]): number => {
  if (!requiredSkills.length) {
    return 0;
  }

  const matches = requiredSkills.filter((skill) => resumeSkills.includes(skill));
  return Math.round((matches.length / requiredSkills.length) * 100);
};

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlatformState>(loadState);

  const save = (nextState: PlatformState) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    setState(nextState);
  };

  const addJob: PlatformContextValue["addJob"] = (job) => {
    const next = recompute({
      ...state,
      jobMatches: [
        {
          ...job,
          id: `job-${Date.now()}`,
          requiredSkills: job.requiredSkills.map(normalizeSkill),
          savedAt: new Date().toISOString(),
        },
        ...state.jobMatches,
      ],
    });
    save(next);
  };

  const analyzeJob: PlatformContextValue["analyzeJob"] = (jobId) => {
    const job = state.jobMatches.find((item) => item.id === jobId);
    if (!job) return;

    const resumeSkills = state.resumeData.skills.map(normalizeSkill);
    const required = job.requiredSkills.map(normalizeSkill);
    const missingSkills = required.filter((skill) => !resumeSkills.includes(skill));

    const analysis: JDAnalysis = {
      id: `analysis-${Date.now()}`,
      jobId: job.id,
      extractedSkills: required,
      missingSkills,
      alignmentScore: skillAlignment(required, resumeSkills),
      analyzedAt: new Date().toISOString(),
    };

    const next = recompute({
      ...state,
      jdAnalyses: [analysis, ...state.jdAnalyses.filter((item) => item.jobId !== job.id)],
    });
    save(next);
  };

  const addResumeSkill: PlatformContextValue["addResumeSkill"] = (skill) => {
    const normalized = normalizeSkill(skill);
    if (!normalized) return;

    if (state.resumeData.skills.includes(normalized)) return;

    const next = recompute({
      ...state,
      resumeData: {
        ...state.resumeData,
        skills: [...state.resumeData.skills, normalized],
        lastUpdated: new Date().toISOString(),
      },
    });
    save(next);
  };

  const setAtsScore: PlatformContextValue["setAtsScore"] = (score) => {
    const bounded = Math.max(0, Math.min(100, Math.round(score)));
    const next = recompute({
      ...state,
      resumeData: {
        ...state.resumeData,
        atsScore: bounded,
        lastUpdated: new Date().toISOString(),
      },
    });
    save(next);
  };

  const updateApplicationStage: PlatformContextValue["updateApplicationStage"] = (jobId, stage) => {
    const existing = state.applications.find((item) => item.jobId === jobId);
    const nextApplications: ApplicationRecord[] = existing
      ? state.applications.map((item) =>
          item.jobId === jobId ? { ...item, stage, updatedAt: new Date().toISOString() } : item,
        )
      : [
          ...state.applications,
          {
            id: `app-${Date.now()}`,
            jobId,
            stage,
            updatedAt: new Date().toISOString(),
          },
        ];

    const next = recompute({
      ...state,
      applications: nextApplications,
    });
    save(next);
  };

  const updatePreferences: PlatformContextValue["updatePreferences"] = (prefs) => {
    const next = recompute({
      ...state,
      preferences: {
        ...state.preferences,
        ...prefs,
      },
    });
    save(next);
  };

  const resetPlatform = () => {
    const next = recompute(initialState);
    save(next);
  };

  const value = useMemo(
    () => ({
      state,
      addJob,
      analyzeJob,
      addResumeSkill,
      setAtsScore,
      updateApplicationStage,
      updatePreferences,
      resetPlatform,
    }),
    [state],
  );

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform must be used inside PlatformProvider");
  }
  return context;
}
