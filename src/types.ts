export type ApplicationStage =
  | "Saved"
  | "Applied"
  | "Interview Scheduled"
  | "Interview Completed"
  | "Offer"
  | "Rejected";

export interface Preferences {
  targetRole: string;
  preferredLocations: string[];
  dailyGoal: number;
}

export interface ResumeData {
  headline: string;
  skills: string[];
  atsScore: number;
  lastUpdated: string;
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  matchScore: number;
  requiredSkills: string[];
  savedAt: string;
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  stage: ApplicationStage;
  updatedAt: string;
}

export interface JDAnalysis {
  id: string;
  jobId: string;
  extractedSkills: string[];
  missingSkills: string[];
  alignmentScore: number;
  analyzedAt: string;
}

export interface ReadinessScore {
  total: number;
  jobMatchQuality: number;
  jdSkillAlignment: number;
  resumeAts: number;
  applicationProgress: number;
  practiceCompletion: number;
}

export interface PlatformState {
  preferences: Preferences;
  resumeData: ResumeData;
  jobMatches: JobMatch[];
  applications: ApplicationRecord[];
  jdAnalyses: JDAnalysis[];
  readinessScore: ReadinessScore;
  lastActivity: string;
}
