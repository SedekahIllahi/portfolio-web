export type BenchmarkResult = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  lessons: string;
  technologies: string[];
  cover: string;
  screenshots: string[];
  screenshotLabels?: string[];
  github: string;
  liveDemo?: string;
  role?: string;
  benchmarkResults?: BenchmarkResult[];
};

export type Skill = {
  name: string;
  icon?: string; // Simple Icons slug → https://cdn.simpleicons.org/{icon}
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};
