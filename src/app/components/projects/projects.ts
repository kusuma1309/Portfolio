import { Component } from '@angular/core';

interface PortfolioProject {
  readonly title: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly category: string;
  readonly imageSrc: string;
  readonly iconPath: string;
  readonly githubUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects: readonly PortfolioProject[] = [
    {
      title: 'Loan Application and Credit Assessment Platform',
      category: 'Frontend Development',
      description:
        'Contributed to a role-based loan platform for customers, loan officers, and administrators. Worked on application interfaces, status tracking, and Flask REST API integration using Axios.',
      technologies: ['React.js', 'JavaScript', 'Vite', 'React Router', 'Axios', 'Flask', 'SQL'],
      imageSrc: '',
      iconPath: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v1.1c1.3.2 2.2 1 2.4 2.2h-2c-.2-.6-.6-.9-1.4-.9-1 0-1.5.4-1.5 1s.5.8 1.8 1.1c2.1.5 3.2 1.2 3.2 3 0 1.5-1 2.5-2.5 2.8V18h-2v-1.7c-1.5-.2-2.5-1.1-2.7-2.5h2c.2.7.7 1.1 1.7 1.1 1 0 1.5-.4 1.5-1s-.5-.9-1.9-1.2c-2-.5-3.1-1.2-3.1-2.9 0-1.4 1-2.4 2.5-2.7V7h2Z',
    },
    {
      title: 'Student Buddy',
      category: 'Personalized Learning Support Framework',
      description:
        'Developed an AI-powered learning support platform that recommends educational resources based on user activity, with Gemini AI generating personalized study recommendations.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'YouTube Data API', 'Gemini API'],
      imageSrc: '',
      iconPath: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-1.8 12.5-3.3-3.3 1.4-1.4 1.9 1.9 5.3-5.3 1.4 1.4-6.7 6.7Z',
    },
    {
      title: 'Sensitive Text Redaction Assistant',
      category: 'Hackathon Project',
      description:
        'Developed an AI-assisted tool to identify and redact personally identifiable information from sensitive text while preserving readability.',
      technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Hugging Face Transformers'],
      imageSrc: '',
      iconPath: 'M6 3h9l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm8 1v5h5M8 13h8M8 16h6',
    },
  ];
}
