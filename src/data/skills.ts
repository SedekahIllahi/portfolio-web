import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "PHP", icon: "php" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "postgresql" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Flutter", icon: "flutter" },
      { name: "Streamlit", icon: "streamlit" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Laravel", icon: "laravel" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "REST API", icon: "fastapi" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    category: "AI / Machine Learning",
    skills: [
      { name: "Hugging Face", icon: "huggingface" },
      { name: "scikit-learn", icon: "scikitlearn" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "Speech Emotion Recognition" },
      { name: "NLP" },
      { name: "LM Studio" },
      { name: "Ollama", icon: "ollama" },
      { name: "GGUF Models" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
      { name: "VS Code", icon: "https://svgl.app/library/vscode.svg" },
      { name: "Postman", icon: "postman" },
      { name: "Laragon" },
      { name: "Figma", icon: "figma" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "Flutter", icon: "flutter" },
    ],
  },
  {
    category: "Operating Systems",
    skills: [
      { name: "Windows", icon: "https://svgl.app/library/windows.svg" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    category: "Development Practices",
    skills: [
      { name: "Object-Oriented Programming" },
      { name: "RESTful API Development" },
      { name: "Responsive Web Design" },
      { name: "Agile Scrum", icon: "scrumalliance" },
      { name: "Git Version Control", icon: "git" },
    ],
  },
];
