import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';
import { MotionService } from '../../services/motion.service';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

@Component({
  selector: 'app-ambient-canvas',
  standalone: true,
  template: `
    <canvas #canvas class="ambient-canvas" aria-hidden="true"></canvas>
    <div #ring class="cursor-ring" aria-hidden="true"></div>
    <div #dot class="cursor-dot" aria-hidden="true"></div>
  `,
  styles: [
    `
      .ambient-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
    `
  ]
})
export class AmbientCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('ring', { static: true }) ringRef!: ElementRef<HTMLDivElement>;
  @ViewChild('dot', { static: true }) dotRef!: ElementRef<HTMLDivElement>;

  private readonly ngZone = inject(NgZone);
  private readonly motionService = inject(MotionService);

  private rafId = 0;
  private width = 0;
  private height = 0;
  private particles: Particle[] = [];
  private mouse = { x: -999, y: -999, tx: -999, ty: -999, active: false };
  private activeTiltEl: HTMLElement | null = null;
  private activeMagneticEl: HTMLElement | null = null;

  private readonly onResize = () => this.resizeCanvas();

  private readonly onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const mode = this.motionService.motionMode();
    const ring = this.ringRef.nativeElement;
    const dot = this.dotRef.nativeElement;

    this.mouse.tx = e.clientX;
    this.mouse.ty = e.clientY;
    if (!this.mouse.active) {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    }

    if (mode !== 'off') {
      ring.style.opacity = '0.88';
      dot.style.opacity = '1';
    }

    const target = e.target as HTMLElement | null;
    if (!target) return;

    // Hover expansion on interactive controls
    const interactive = target.closest('a, button, input, textarea, [data-interactive]');
    ring.classList.toggle('is-hovering', Boolean(interactive));

    // Spotlight + 3D tilt on cards
    const card = target.closest('.spotlight-card') as HTMLElement | null;
    if (this.activeTiltEl && this.activeTiltEl !== card) {
      this.activeTiltEl.style.transform = '';
      this.activeTiltEl = null;
    }
    if (card && mode !== 'off') {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (card.hasAttribute('data-tilt')) {
        const maxTilt = mode === 'fluid' ? 5 : 2;
        const rx = (y / rect.height - 0.5) * -maxTilt;
        const ry = (x / rect.width - 0.5) * maxTilt;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
        this.activeTiltEl = card;
      }
    }

    // Magnetic buttons
    const magnetic = target.closest('[data-magnetic]') as HTMLElement | null;
    if (this.activeMagneticEl && this.activeMagneticEl !== magnetic) {
      this.activeMagneticEl.style.transform = 'translate3d(0, 0, 0)';
      this.activeMagneticEl = null;
    }
    if (magnetic && mode !== 'off') {
      const rect = magnetic.getBoundingClientRect();
      const strength = mode === 'fluid' ? 0.24 : 0.1;
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      magnetic.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      this.activeMagneticEl = magnetic;
    }
  };

  private readonly onPointerLeave = () => {
    this.mouse.active = false;
    this.ringRef.nativeElement.style.opacity = '0';
    this.dotRef.nativeElement.style.opacity = '0';
    if (this.activeTiltEl) {
      this.activeTiltEl.style.transform = '';
      this.activeTiltEl = null;
    }
    if (this.activeMagneticEl) {
      this.activeMagneticEl.style.transform = 'translate3d(0, 0, 0)';
      this.activeMagneticEl = null;
    }
  };

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;

    this.ngZone.runOutsideAngular(() => {
      this.resizeCanvas();
      window.addEventListener('resize', this.onResize, { passive: true });
      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
      document.addEventListener('pointerleave', this.onPointerLeave);
      this.loop();
    });
  }

  ngOnDestroy(): void {
    if (typeof window === 'undefined') return;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('pointerleave', this.onPointerLeave);
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width * dpr;
    canvas.height = this.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(62, Math.max(24, Math.floor((this.width * this.height) / 23000)));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.1
    }));
  }

  private loop(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    const mode = this.motionService.motionMode();
    const isLight = this.motionService.theme() === 'light';

    if (this.mouse.active && mode !== 'off') {
      this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.16;
      this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.16;
      const ring = this.ringRef.nativeElement;
      const dot = this.dotRef.nativeElement;
      ring.style.transform = `translate3d(${this.mouse.x - ring.offsetWidth / 2}px, ${this.mouse.y - ring.offsetHeight / 2}px, 0)`;
      dot.style.transform = `translate3d(${this.mouse.tx - 3.5}px, ${this.mouse.ty - 3.5}px, 0)`;
    }

    if (ctx) {
      ctx.clearRect(0, 0, this.width, this.height);

      if (mode !== 'off') {
        const primary = isLight ? '#0284c7' : '#00abf0';
        const accent = isLight ? '#7c3aed' : '#8b5cf6';
        const alphaBase = mode === 'fluid' ? (isLight ? 0.24 : 0.36) : isLight ? 0.12 : 0.17;

        // Soft radial aura following cursor
        if (this.mouse.active) {
          const radius = mode === 'fluid' ? 280 : 180;
          const grad = ctx.createRadialGradient(
            this.mouse.x,
            this.mouse.y,
            0,
            this.mouse.x,
            this.mouse.y,
            radius
          );
          grad.addColorStop(0, primary);
          grad.addColorStop(1, 'transparent');
          ctx.save();
          ctx.globalAlpha = mode === 'fluid' ? (isLight ? 0.08 : 0.14) : 0.05;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(this.mouse.x, this.mouse.y, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Particles & fluid cursor connections
        const influence = mode === 'fluid' ? 190 : 125;
        const pull = mode === 'fluid' ? 0.032 : 0.014;

        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > this.width) p.vx *= -1;
          if (p.y < 0 || p.y > this.height) p.vy *= -1;

          if (this.mouse.active) {
            const dx = this.mouse.x - p.x;
            const dy = this.mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < influence && dist > 1) {
              const force = (1 - dist / influence) * pull;
              p.x += dx * force;
              p.y += dy * force;

              ctx.save();
              ctx.globalAlpha = (1 - dist / influence) * alphaBase * 1.15;
              ctx.strokeStyle = primary;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(this.mouse.x, this.mouse.y);
              ctx.stroke();
              ctx.restore();
            }
          }

          for (let j = i + 1; j < this.particles.length; j++) {
            const p2 = this.particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 118) {
              ctx.save();
              ctx.globalAlpha = (1 - dist / 118) * (alphaBase * 0.52);
              ctx.strokeStyle = accent;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
              ctx.restore();
            }
          }

          ctx.save();
          ctx.globalAlpha = alphaBase;
          ctx.fillStyle = primary;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    this.rafId = requestAnimationFrame(() => this.loop());
  }
}
