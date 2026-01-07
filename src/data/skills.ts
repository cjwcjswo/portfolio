export interface SkillCategory {
  name: string;
  skills: Array<{
    name: string;
    level: 'expert' | 'proficient' | 'intermediate' | 'beginner';
  }>;
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'C++', level: 'expert' },
      { name: 'Golang', level: 'proficient' },
      { name: 'Python', level: 'proficient' },
      { name: 'PHP', level: 'intermediate' },
      { name: 'C#', level: 'intermediate' },
    ]
  },
  {
    name: 'Database',
    skills: [
      { name: 'MySQL', level: 'expert' },
      { name: 'Redis', level: 'proficient' },
      { name: 'PostgreSQL', level: 'intermediate' },
    ]
  },
  {
    name: 'DevOps',
    skills: [
      { name: 'Docker', level: 'proficient' },
      { name: 'Jenkins', level: 'proficient' },
      { name: 'AWS', level: 'intermediate' },
      { name: 'Fluentd', level: 'intermediate' },
      { name: 'Elasticsearch', level: 'intermediate' },
      { name: 'Kibana', level: 'intermediate' },
    ]
  },
  {
    name: 'Collaboration',
    skills: [
      { name: 'Jira', level: 'proficient' },
      { name: 'Confluence', level: 'proficient' },
      { name: 'Git', level: 'expert' },
      { name: 'VS Code', level: 'expert' },
      { name: 'JetBrains IDE', level: 'proficient' },
    ]
  }
];

