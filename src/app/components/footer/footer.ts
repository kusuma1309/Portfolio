import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly name = 'Kusuma B';
  protected readonly year = new Date().getFullYear();
  protected readonly sections = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'expertise' },
    { label: 'Journey', id: 'journey' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];
  protected readonly socialLinks = [
    { label: 'GitHub', href: 'https://github.com/kusuma1309' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kusuma1309/' },
  ];
}
