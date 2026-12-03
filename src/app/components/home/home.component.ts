import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly roles = [
    'Desarrollador Full Stack',
    'Infraestructura TI & Proxmox VE',
    'Automatización con n8n & Docker',
    'Vibe Coding & Flujos con IA'
  ];

  readonly displayedRole = signal(this.roles[0]);
  readonly focusTags = ['Proxmox VE', 'Docker', 'QNAP', 'n8n', 'Active Directory', 'Angular', 'Bitwarden', 'WordPress'];

  private roleIdx = 0;
  private charIdx = this.roles[0].length;
  private deleting = true;
  private timerId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.timerId = setTimeout(() => this.tick(), 1800);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }

  private tick(): void {
    const current = this.roles[this.roleIdx];
    if (!this.deleting) {
      this.charIdx++;
      this.displayedRole.set(current.slice(0, this.charIdx));
      if (this.charIdx === current.length) {
        this.deleting = true;
        this.timerId = setTimeout(() => this.tick(), 2100);
        return;
      }
      this.timerId = setTimeout(() => this.tick(), 55);
    } else {
      this.charIdx--;
      this.displayedRole.set(current.slice(0, this.charIdx));
      if (this.charIdx === 0) {
        this.deleting = false;
        this.roleIdx = (this.roleIdx + 1) % this.roles.length;
        this.timerId = setTimeout(() => this.tick(), 320);
        return;
      }
      this.timerId = setTimeout(() => this.tick(), 30);
    }
  }
}
