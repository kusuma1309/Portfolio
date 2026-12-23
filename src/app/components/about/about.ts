import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly introduction =
    'I’m drawn to the process of turning an idea into something clear and useful. I enjoy learning through hands-on exploration, refining my work step by step, and hope to bring that curiosity to my first software development role.';
  protected readonly photoSrc = 'images/kusuma.jpeg';
}
