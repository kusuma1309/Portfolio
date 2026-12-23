import { Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';

interface NavigationItem {
  readonly label: string;
  readonly sectionId: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @ViewChild('menuToggle') private menuToggleButton?: ElementRef<HTMLButtonElement>;

  protected readonly menuOpen = signal(false);
  protected readonly activeSection = signal('home');

  protected readonly navigationItems: readonly NavigationItem[] = [
    { label: 'Home', sectionId: 'home' },
    { label: 'About Me', sectionId: 'about' },
    { label: 'Skills & Expertise', sectionId: 'expertise' },
    { label: 'My Journey', sectionId: 'journey' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Contact Me', sectionId: 'contact' },
  ];

  protected navigateTo(sectionId: string): void {
    this.activeSection.set(sectionId);
    this.menuOpen.set(false);
    this.returnFocusToToggleOnMobile();
  }

  protected toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:keydown.escape')
  protected onEscape(): void {
    if (!this.menuOpen()) {
      return;
    }

    this.closeMenu();
    this.returnFocusToToggleOnMobile();
  }

  private returnFocusToToggleOnMobile(): void {
    if (window.matchMedia('(max-width: 56rem)').matches) {
      this.menuToggleButton?.nativeElement.focus();
    }
  }

  @HostListener('window:scroll')
  protected updateActiveSection(): void {
    const marker = window.scrollY + 120;
    let currentSection = this.navigationItems[0].sectionId;

    for (const item of this.navigationItems) {
      const section = document.getElementById(item.sectionId);

      if (section && section.getBoundingClientRect().top + window.scrollY <= marker) {
        currentSection = item.sectionId;
      }
    }

    this.activeSection.set(currentSection);
  }
}
