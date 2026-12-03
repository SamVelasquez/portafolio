import { Component, signal } from '@angular/core';

export interface TechSkill {
  name: string;
  percentage: number;
}

export interface SoftSkill {
  tag: 'Vibe Coding' | 'Habilidad Blanda';
  title: string;
  description: string;
  icon: 'sparkles' | 'bolt' | 'search' | 'chat' | 'team' | 'book';
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  readonly filter = signal<'all' | 'code' | 'support' | 'soft'>('all');

  readonly programmingSkills: TechSkill[] = [
    { name: 'HTML', percentage: 70 },
    { name: 'COMPOSER', percentage: 70 },
    { name: 'DOCKER', percentage: 66 },
    { name: 'WORDPRESS', percentage: 60 },
    { name: 'SQL SERVER', percentage: 55 },
    { name: 'MY SQL', percentage: 50 },
    { name: 'GIT', percentage: 50 },
    { name: 'JAVASCRIPT', percentage: 45 },
    { name: 'CSS / SASS', percentage: 40 },
    { name: 'PHP', percentage: 35 },
    { name: 'GULP', percentage: 25 },
    { name: 'ANGULAR', percentage: 25 },
    { name: 'NODE JS', percentage: 20 },
    { name: 'C#', percentage: 20 },
    { name: 'PYTHON', percentage: 15 }
  ];

  readonly supportSkills: TechSkill[] = [
    { name: 'TROUBLESHOOTING', percentage: 85 },
    { name: 'SOPORTE HW / SW', percentage: 80 },
    { name: 'PROXMOX VE & VIRTUALIZACIÓN', percentage: 75 },
    { name: 'CLÚSTERES & BACKUPS (QNAP)', percentage: 75 },
    { name: 'SISTEMAS OPERATIVOS', percentage: 75 },
    { name: 'ACTIVE DIRECTORY', percentage: 75 },
    { name: 'BITWARDEN & SEGURIDAD', percentage: 75 },
    { name: 'AUTOMATIZACIÓN (n8n)', percentage: 70 },
    { name: 'GESTIÓN DE TICKETS', percentage: 70 },
    { name: 'REDES (NETWORKING)', percentage: 65 }
  ];

  readonly softSkills: SoftSkill[] = [
    {
      tag: 'Vibe Coding',
      title: 'Desarrollo Asistido por IA',
      description:
        'Uso estratégico de agentes e IA para prototipar rápido, refactorizar código y acelerar entregas manteniendo criterio técnico y revisión real.',
      icon: 'sparkles'
    },
    {
      tag: 'Vibe Coding',
      title: 'Prompting & Arquitectura Iterativa',
      description:
        'Capacidad para traducir necesidades del negocio en especificaciones claras, validar resultados paso a paso y depurar integraciones.',
      icon: 'bolt'
    },
    {
      tag: 'Habilidad Blanda',
      title: 'Resolución Analítica de Problemas',
      description:
        'Metodología sistemática para aislar causas raíz bajo presión, tanto en incidencias de soporte crítico como en errores de código.',
      icon: 'search'
    },
    {
      tag: 'Habilidad Blanda',
      title: 'Comunicación con Usuarios y Clientes',
      description:
        'Empatía técnica para explicar soluciones en lenguaje claro, levantar requerimientos reales y acompañar a los usuarios finales.',
      icon: 'chat'
    },
    {
      tag: 'Habilidad Blanda',
      title: 'Trabajo en Equipo y Convivencia',
      description:
        'Colaboración activa, actitud constructiva y enfoque en construir relaciones laborales sanas y un ambiente resolutivo.',
      icon: 'team'
    },
    {
      tag: 'Habilidad Blanda',
      title: 'Aprendizaje Continuo y Autonomía',
      description:
        'Iniciativa para investigar e implementar herramientas Open Source (Docker, n8n, Bitwarden) que ahorren tiempo y mejoren procesos.',
      icon: 'book'
    }
  ];

  setFilter(category: 'all' | 'code' | 'support' | 'soft'): void {
    this.filter.set(category);
  }
}
