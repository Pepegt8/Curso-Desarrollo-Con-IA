export enum Status {
  TODO        = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE        = 'DONE',
}

export enum Priority {
  HIGH = 'HIGH',
  MED  = 'MED',
  LOW  = 'LOW',
}

export enum Role {
  ADMIN = 'ADMIN',
  USER  = 'USER',
}

export interface User {
  id:            string
  name:          string
  email:         string
  password_hash: string
  created_at:    string
}

export interface Project {
  id:          string
  name:        string
  description: string | null
  archived_at: string | null
  created_by:  string
}

export interface ProjectMember {
  id:         string
  user_id:    string
  project_id: string
  role:       Role
}

export interface Tag {
  id:    string
  name:  string
  color: string
}

export interface Ticket {
  id:          string
  title:       string
  description: string | null
  status:      Status
  priority:    Priority
  project_id:  string
  created_by:  string
  archived_at: string | null
  created_at:  string
  updated_at:  string
}

export interface TicketAssignee {
  ticket_id: string
  user_id:   string
}

export interface Comment {
  id:         string
  ticket_id:  string
  user_id:    string
  body:       string
  created_at: string
  deleted_at: string | null
}

export interface AuditLog {
  id:        string
  ticket_id: string
  field:     string
  old_value: string
  new_value: string
  actor_id:  string
  timestamp: string
}

export interface TicketLock {
  ticket_id:  string
  locked_by:  string
  locked_at:  string
  expires_at: string
}
