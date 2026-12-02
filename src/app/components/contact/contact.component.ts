import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  readonly email = 'Alexander.vivas99@gmail.com';
  readonly isCopied = signal(false);

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
    } catch {
      const input = document.createElement('textarea');
      input.value = this.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    this.isCopied.set(true);
    setTimeout(() => this.isCopied.set(false), 2000);
  }
}
