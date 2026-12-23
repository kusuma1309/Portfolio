import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly profile = {
    name: 'Kusuma B',
    firstName: 'Kusuma',
    degree: 'B.Tech',
    graduationYear: 2027,
    title: 'Aspiring Software Developer',
    photoSrc: 'images/kusuma-profile.jpg',
    resumeHref: 'assets/Kusuma-B-Resume.pdf',
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/kusuma1309' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kusuma1309/' },
      { label: 'Email', href: 'mailto:kusumareddy1309@gmail.com' },
    ],
  };

  protected readonly greetingText = 'Hey there, I am';
  protected readonly greetingLetters = Array.from(this.greetingText);
  protected readonly nameLetters = Array.from(this.profile.name);
  protected readonly titleLetters = Array.from(this.profile.title);
  protected readonly skills = ['Python', 'JavaScript', 'TypeScript', 'Angular', 'HTML', 'CSS'];
}
