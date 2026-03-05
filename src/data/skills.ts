export interface Skill {
  name: string;
  level: number;
  category: string;
}

export const skills: Skill[] = [
  { name: 'React', level: 90, category: '前端' },
  { name: 'TypeScript', level: 85, category: '前端' },
  { name: 'JavaScript', level: 90, category: '前端' },
  { name: 'Tailwind CSS', level: 85, category: '前端' },
  { name: 'Node.js', level: 75, category: '后端' },
  { name: 'Python', level: 70, category: '后端' },
  { name: 'Git', level: 85, category: '工具' },
  { name: 'Docker', level: 65, category: '工具' },
];