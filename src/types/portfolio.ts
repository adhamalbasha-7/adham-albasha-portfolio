export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  cardLabel: 'TEAM PROJECT' | 'INDIVIDUAL PROJECT';
  projectType: 'Team Final Project' | 'Team Project' | 'Individual Project';
  filterGroup: 'Team Project' | 'Individual Project';
  myRole: string;
  cardContribution?: string;
  shortDescription: string;
  workflowNote?: string;
  context: string;
  summary: string;
  contributionDetails: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  projectFacts: ProjectFact[];
  reviewNotes?: string;
  repoUrl?: string;
  liveDemoUrl?: string;
  screenshot: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface JourneyItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: 'Education' | 'Training' | 'Volunteer Experience';
  description: string;
  details?: string[];
}
