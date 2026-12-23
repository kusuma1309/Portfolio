import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly email = 'kusumareddy1309@gmail.com';
  protected readonly socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kusuma1309/' },
    { label: 'GitHub', href: 'https://github.com/kusuma1309' },
  ];
  protected readonly formStatus = signal('');

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    const values = new FormData(form);
    const name = String(values.get('name') ?? '').trim();
    const senderEmail = String(values.get('email') ?? '').trim();
    const subject = String(values.get('subject') ?? '').trim();
    const message = String(values.get('message') ?? '').trim();

    const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
    if (!emailPattern.test(senderEmail)) {
      this.formStatus.set('Enter a valid email address, for example name@example.com.');
      return;
    }

    const body = `From: ${name}\nEmail: ${senderEmail}\n\n${message}`;

    window.location.href = `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.formStatus.set('Your email app should open with the message ready to send.');
  }
}
