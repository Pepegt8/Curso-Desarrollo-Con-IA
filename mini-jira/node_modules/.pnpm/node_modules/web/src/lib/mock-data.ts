import type { User, Project, ProjectMember, Tag, Ticket } from './types'
import { Status, Priority, Role } from './types'

export const USERS: User[] = [
  { id: 'u1', name: 'Laura Méndez',   email: 'laura@empresa.com',   password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u2', name: 'Carlos Rivas',   email: 'carlos@empresa.com',  password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u3', name: 'Diana Ortiz',    email: 'diana@empresa.com',   password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u4', name: 'Marcos Peña',    email: 'marcos@empresa.com',  password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u5', name: 'Ana Solís',      email: 'ana@empresa.com',     password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u6', name: 'Roberto Vera',   email: 'roberto@empresa.com', password_hash: '', created_at: '2026-01-01T00:00:00Z' },
  { id: 'u7', name: 'Pedro Quintero', email: 'pedro@empresa.com',   password_hash: '', created_at: '2026-01-01T00:00:00Z' },
]

export const PROJECTS: Project[] = [
  { id: 'p1', name: 'Rediseño Web',         description: 'Renovación visual y de UX del sitio corporativo.',    archived_at: null,                   created_by: 'u1' },
  { id: 'p2', name: 'App Móvil Clientes',   description: 'Lanzamiento beta iOS y Android para clientes VIP.',   archived_at: null,                   created_by: 'u2' },
  { id: 'p3', name: 'Migración a Postgres', description: 'Plan de migración del motor de base de datos.',        archived_at: null,                   created_by: 'u4' },
  { id: 'p4', name: 'Onboarding RH',        description: 'Flujo de bienvenida y documentación interna.',         archived_at: null,                   created_by: 'u5' },
  { id: 'p5', name: 'Campaña Q1 2026',      description: 'Comunicación y assets para la campaña de trimestre.',  archived_at: '2026-03-02T00:00:00Z', created_by: 'u6' },
]

export const PROJECT_MEMBERS: ProjectMember[] = [
  { id: 'pm1', user_id: 'u1', project_id: 'p1', role: Role.ADMIN },
  { id: 'pm2', user_id: 'u2', project_id: 'p1', role: Role.USER  },
  { id: 'pm3', user_id: 'u4', project_id: 'p1', role: Role.USER  },
  { id: 'pm4', user_id: 'u2', project_id: 'p2', role: Role.ADMIN },
  { id: 'pm5', user_id: 'u5', project_id: 'p2', role: Role.USER  },
  { id: 'pm6', user_id: 'u4', project_id: 'p3', role: Role.ADMIN },
  { id: 'pm7', user_id: 'u6', project_id: 'p3', role: Role.USER  },
]

export const TAGS: Tag[] = [
  { id: 't1', name: 'bug',      color: '#d92d20' },
  { id: 't2', name: 'feature',  color: '#0071e3' },
  { id: 't3', name: 'research', color: '#8a6a9a' },
  { id: 't4', name: 'diseño',   color: '#3d8b7a' },
  { id: 't5', name: 'frontend', color: '#c68415' },
  { id: 't6', name: 'backend',  color: '#5b6f9a' },
  { id: 't7', name: 'api',      color: '#a85c6b' },
  { id: 't8', name: 'urgente',  color: '#d92d20' },
]

export const TICKETS: Ticket[] = [
  { id: 'T-112', title: 'Rediseñar la página de inicio con nueva hero',                  description: null, status: Status.IN_PROGRESS, priority: Priority.HIGH, project_id: 'p1', created_by: 'u3', archived_at: null, created_at: '2026-04-18T09:14:00Z', updated_at: '2026-04-25T10:00:00Z' },
  { id: 'T-118', title: 'Error 500 al subir avatar mayor a 2 MB',                        description: null, status: Status.TODO,        priority: Priority.HIGH, project_id: 'p1', created_by: 'u2', archived_at: null, created_at: '2026-04-20T11:00:00Z', updated_at: '2026-04-25T09:00:00Z' },
  { id: 'T-109', title: 'Entrevistas con 5 clientes sobre el nuevo flujo de pago',       description: null, status: Status.IN_PROGRESS, priority: Priority.MED,  project_id: 'p2', created_by: 'u5', archived_at: null, created_at: '2026-04-15T08:00:00Z', updated_at: '2026-04-25T07:00:00Z' },
  { id: 'T-121', title: 'Corregir contraste de tipografía en modo claro',                description: null, status: Status.DONE,        priority: Priority.LOW,  project_id: 'p1', created_by: 'u1', archived_at: null, created_at: '2026-04-10T14:00:00Z', updated_at: '2026-04-24T16:00:00Z' },
  { id: 'T-104', title: 'Endpoint /projects/:id/metrics devuelve datos inconsistentes', description: null, status: Status.TODO,        priority: Priority.HIGH, project_id: 'p3', created_by: 'u4', archived_at: null, created_at: '2026-04-22T10:00:00Z', updated_at: '2026-04-25T08:30:00Z' },
  { id: 'T-115', title: 'Documentar el flujo de autenticación con JWT y refresh',        description: null, status: Status.TODO,        priority: Priority.MED,  project_id: 'p3', created_by: 'u6', archived_at: null, created_at: '2026-04-23T09:00:00Z', updated_at: '2026-04-25T05:00:00Z' },
  { id: 'T-099', title: 'Agregar selector de idioma en el header',                       description: null, status: Status.DONE,        priority: Priority.LOW,  project_id: 'p1', created_by: 'u2', archived_at: null, created_at: '2026-04-05T10:00:00Z', updated_at: '2026-04-23T11:00:00Z' },
  { id: 'T-123', title: 'Validación de formularios con mensajes en español',             description: null, status: Status.IN_PROGRESS, priority: Priority.MED,  project_id: 'p1', created_by: 'u2', archived_at: null, created_at: '2026-04-24T14:00:00Z', updated_at: '2026-04-25T09:35:00Z' },
  { id: 'T-107', title: 'Optimizar carga del dashboard: queries en 120ms',               description: null, status: Status.TODO,        priority: Priority.MED,  project_id: 'p3', created_by: 'u4', archived_at: null, created_at: '2026-04-24T15:00:00Z', updated_at: '2026-04-25T09:20:00Z' },
  { id: 'T-120', title: 'Redactar copy para el onboarding de nuevos usuarios',           description: null, status: Status.DONE,        priority: Priority.LOW,  project_id: 'p4', created_by: 'u5', archived_at: null, created_at: '2026-04-08T10:00:00Z', updated_at: '2026-04-22T10:00:00Z' },
  { id: 'T-117', title: 'Revisar accesibilidad WCAG AA en formularios',                  description: null, status: Status.IN_PROGRESS, priority: Priority.HIGH, project_id: 'p1', created_by: 'u1', archived_at: null, created_at: '2026-04-24T12:00:00Z', updated_at: '2026-04-25T09:40:00Z' },
  { id: 'T-124', title: 'Integrar servicio de email Resend para notificaciones',         description: null, status: Status.TODO,        priority: Priority.MED,  project_id: 'p3', created_by: 'u4', archived_at: null, created_at: '2026-04-24T16:00:00Z', updated_at: '2026-04-25T09:30:00Z' },
]
