import { Component } from '@angular/core';

interface SkillGroup {
  readonly title: string;
  readonly skills: readonly string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups: readonly SkillGroup[] = [
    { title: 'Programming Languages', skills: ['Python', 'JavaScript', 'TypeScript'] },
    { title: 'Frontend Development', skills: ['HTML', 'CSS', 'React.js', 'Angular'] },
    { title: 'Backend & APIs', skills: ['Flask', 'REST API Integration'] },
    { title: 'Databases', skills: ['SQL', 'MySQL (Foundational)'] },
    { title: 'AI & Data', skills: ['Machine Learning', 'OCR', 'Generative AI'] },
    { title: 'Tools & Design', skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Axios', 'Figma'] },
  ];
}
