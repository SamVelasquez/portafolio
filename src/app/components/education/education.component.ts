import { Component, signal } from '@angular/core';

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  current?: boolean;
  summary: string;
  highlights?: string[];
  tags?: string[];
  dashed?: boolean;
}

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
  readonly filter = signal<'all' | 'work' | 'edu'>('all');

  readonly workHistory: TimelineEntry[] = [
    {
      period: '2024 — Actualidad',
      role: 'Soporte TI',
      organization: 'Grupo AMF',
      current: true,
      summary:
        'Soporte técnico e implementación de mejoras Open Source para optimizar las operaciones del área de TI.',
      highlights: [
        'Armado y configuración de servidores en entorno Open Source con Proxmox VE, formando un clúster con servidor adicional para respaldos de máquinas virtuales del entorno productivo hacia NAS QNAP.',
        'Implementación y configuración de gestor de contraseñas (Bitwarden).',
        'Integración de sistema de inventario TI conectado con portal de empleados (Buk) y Active Directory.',
        'Mejoramiento de la intranet corporativa mediante WordPress.',
        'Creación de workflows con n8n para agilizar actividades repetitivas.',
        'Soporte técnico y acompañamiento a usuarios de la empresa.'
      ],
      tags: ['Proxmox VE', 'Clúster / QNAP', 'Bitwarden', 'Active Directory', 'Buk', 'n8n', 'Docker', 'WordPress']
    },
    {
      period: '2022 — 2023',
      role: 'Desarrollador Full Stack',
      organization: 'Dimension',
      summary:
        'Mantención y evolución de proyectos en el ámbito financiero, implementando mejoras continuas en el sistema.',
      highlights: [
        'Toma y análisis de requerimientos y diseño junto con el cliente.',
        'Control de versiones con Git.',
        'Creación y modificación de procedimientos almacenados en SQL.'
      ],
      tags: ['SQL Server', 'Git', 'Full Stack']
    },
    {
      period: '2021',
      role: 'Práctica Laboral — Desarrollo Web',
      organization: 'Fixlabs',
      summary: 'Maquetación y desarrollo de sitios web a medida utilizando WordPress.',
      highlights: [
        'Toma de requerimientos directamente con el cliente.',
        'Análisis de requerimientos, diseño y desarrollo de aplicaciones web con WordPress.'
      ],
      tags: ['WordPress', 'Diseño Web']
    }
  ];

  readonly educationHistory: TimelineEntry[] = [
    {
      period: '2019 — 2022',
      role: 'Analista Programador',
      organization: 'Santo Tomás CFT',
      current: true,
      summary:
        'Formación técnica superior enfocada en lenguajes de programación, bases de datos relacionales y desarrollo de software para entornos profesionales.',
      tags: ['Programación', 'Bases de Datos', 'Desarrollo Web']
    },
    {
      period: '2013 — 2017',
      role: 'Enseñanza Media',
      organization: 'Colegio Santa Rosalía',
      summary:
        'Formación escolar completa que sentó las bases para mi vocación y carrera en informática y tecnología.'
    },
    {
      period: 'Continuo',
      role: 'Formación Autodidacta & Ecosistema IA',
      organization: 'Open Source · Automatización · Vibe Coding',
      dashed: true,
      summary:
        'Actualización constante en contenedores Docker, flujos con n8n, despliegue en nube (Cloudflare / Netlify) y desarrollo asistido con agentes de IA.',
      tags: ['Docker', 'n8n', 'Cloudflare', 'Vibe Coding']
    }
  ];

  setFilter(category: 'all' | 'work' | 'edu'): void {
    this.filter.set(category);
  }
}
