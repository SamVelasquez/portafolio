import { Component, Input, inject } from '@angular/core';
import { MotionService } from '../../services/motion.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() activeSection = 'inicio';
  readonly motion = inject(MotionService);

  readonly navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'trayectoria', label: 'Trayectoria' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'contacto', label: 'Contacto' }
  ];
}
