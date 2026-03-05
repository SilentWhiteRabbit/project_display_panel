export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: '项目一',
    description: '这是一个示例项目，展示你的技能和创造力。',
    image: 'https://via.placeholder.com/600x400',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: '项目二',
    description: '另一个精彩的项目，展示不同的技术栈。',
    image: 'https://via.placeholder.com/600x400',
    techStack: ['Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: '项目三',
    description: '更多项目可以在这里展示。',
    image: 'https://via.placeholder.com/600x400',
    techStack: ['Vue.js', 'Vuex', 'Sass'],
    githubUrl: 'https://github.com',
  },
];