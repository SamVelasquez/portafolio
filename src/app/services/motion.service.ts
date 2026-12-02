import { Injectable, signal } from '@angular/core';

export type MotionMode = 'fluid' | 'subtle' | 'off';
export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class MotionService {
  readonly motionMode = signal<MotionMode>('fluid');
  readonly theme = signal<ThemeMode>('dark');

  constructor() {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const savedMotion = localStorage.getItem('sv_motion') as MotionMode | null;
      if (savedMotion && ['fluid', 'subtle', 'off'].includes(savedMotion)) {
        this.motionMode.set(savedMotion);
      } else if (reduced) {
        this.motionMode.set('subtle');
      }

      const savedTheme = localStorage.getItem('sv_theme') as ThemeMode | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.theme.set(savedTheme);
      }

      this.applyBodyClasses();
    }
  }

  cycleMotionMode(): void {
    const order: MotionMode[] = ['fluid', 'subtle', 'off'];
    const next = order[(order.indexOf(this.motionMode()) + 1) % order.length];
    this.motionMode.set(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sv_motion', next);
    }
    this.applyBodyClasses();
  }

  toggleTheme(): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sv_theme', next);
    }
    this.applyBodyClasses();
  }

  motionLabel(): string {
    switch (this.motionMode()) {
      case 'fluid':
        return 'Cursor: Fluido';
      case 'subtle':
        return 'Cursor: Sutil';
      case 'off':
        return 'Cursor: Off';
    }
  }

  private applyBodyClasses(): void {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', this.theme());
    document.body.classList.toggle('cursor-off', this.motionMode() === 'off');
  }
}
