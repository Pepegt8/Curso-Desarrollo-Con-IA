# CLAUDE.md — Mini Jira

Guía de referencia para Claude Code al trabajar en este repositorio.
Specs completas en `Base-Specs/specs.md` y backlog en `Specs-MiniJira/compact-backlog.md`.

---

## Proyecto

Herramienta interna de gestión de tickets para ~10 personas. MVP en 3 semanas.
Stack completo en `Base-Specs/architecture.md`. Modelo de datos en `Base-Specs/er.md`.

---

## Estructura del monorepo

```
mini-jira/
├── apps/
│   ├── web/                  # React 18 + Vite + TypeScript
│   └── api/                  # Node.js + Express + TypeScript
├── packages/
│   └── shared/               # Tipos TS, enums y schemas Zod compartidos
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json              # workspace root (scripts globales)
```

### apps/web/src

```
src/
├── features/                 # Código organizado por dominio (una carpeta por épica)
│   ├── auth/
│   ├── projects/
│   ├── tickets/
│   ├── comments/
│   └── dashboard/
├── components/
│   └── ui/                   # Componentes shadcn/ui generados (no editar manualmente)
├── lib/                      # api client, query client, utils
├── pages/                    # Componentes de nivel de ruta (React Router)
├── styles.css                # Design system del prototipo — importar ANTES que index.css
├── index.css                 # Tailwind directives (@tailwind base/components/utilities)
└── main.tsx
```

### apps/api/src

```
src/
├── routes/                   # Express routers por dominio (auth, tickets, projects…)
├── middleware/                # JWT auth, validación de permisos, error handler
├── services/                 # Lógica de negocio (separada de los routers)
├── lib/                      # Prisma client, email client (Resend)
└── index.ts
```

### packages/shared/src

```
src/
├── enums/                    # Status, Priority, Role (ADMIN | USER)
├── schemas/                  # Schemas Zod (fuente de verdad para validación)
└── types/                    # Interfaces TS derivadas de los schemas
```

---

## Comandos de desarrollo

```bash
# Instalar dependencias (desde la raíz)
pnpm install

# Levantar todo (PostgreSQL + API + Web)
docker-compose up -d          # PostgreSQL en puerto 5432
pnpm dev                      # Inicia web y api en paralelo (turbo/concurrently)

# Solo una app
pnpm --filter web dev         # Vite dev server — http://localhost:5173
pnpm --filter api dev         # ts-node-dev / tsx watch — http://localhost:3000

# Migraciones Prisma (desde apps/api)
pnpm --filter api db:migrate  # prisma migrate dev
pnpm --filter api db:studio   # prisma studio

# Linting y formato
pnpm lint                     # ESLint en todo el workspace
pnpm format                   # Prettier en todo el workspace

# Tests
pnpm test                     # Vitest (unit) en web y api
pnpm test:e2e                 # Playwright (e2e)
```

---

## Convenciones de componentes (apps/web)

### Nomenclatura

| Artefacto | Convención | Ejemplo |
|---|---|---|
| Componente React | PascalCase, archivo `.tsx` | `TicketCard.tsx` |
| Hook custom | `use` prefix, camelCase, archivo `.ts` | `useTicketLock.ts` |
| Tipos locales de feature | `<Feature>.types.ts` | `tickets.types.ts` |
| Utilidades puras | camelCase, archivo `.ts` | `formatDate.ts` |
| Página (ruta) | PascalCase + `Page` suffix | `ProjectDetailPage.tsx` |

### Reglas

- Cada feature es autónoma: sus componentes, hooks y tipos viven **dentro** de `features/<domain>/`.
- Los componentes de `components/ui/` son exclusivamente los generados por shadcn/ui. No crear componentes genéricos ahí.
- Los exports de cada feature van por un `index.ts` de barril — no importar rutas internas desde fuera del feature.
- Estado del servidor → React Query (TBD: confirmar con el equipo). Estado UI local (modales, filtros activos) → Zustand.

---

## Tokens de diseño y CSS

El prototipo en `Prototype/styles.css` es la fuente de verdad visual. **No duplicar sus valores CSS en Tailwind config ni en clases inline.**

### Integración

```tsx
// apps/web/src/main.tsx — ORDEN OBLIGATORIO
import './styles.css'   // tokens CSS del prototipo (--accent, --todo, --progress, etc.)
import './index.css'    // @tailwind base / components / utilities
```

### Regla de uso

- **Colores y sombras de dominio** (estados, prioridades, superficies) → usar las variables CSS directas: `className="chip todo"`, `style={{ color: 'var(--accent)' }}` o `bg-[var(--accent)]` en Tailwind.
- **Layout, spacing, flex/grid** → clases Tailwind estándar (`flex`, `gap-4`, `p-6`, etc.).
- **Conflicto de especificidad**: si un estilo Tailwind sobreescribe un estilo de `styles.css`, añadir `!important` **solo** en `styles.css`, nunca en clases Tailwind.

### Variables clave (de `Prototype/styles.css`)

| Variable | Uso |
|---|---|
| `--accent` / `--accent-hover` | CTA primarios, focus rings |
| `--todo` / `--progress` / `--done` | Chips de estado de ticket |
| `--p-high` / `--p-med` / `--p-low` | Chips de prioridad |
| `--shadow-modal` | Modales y drawers |
| `--r-sm` / `--r-md` / `--r-lg` | Border radius consistentes |

---

## Validación con Zod

Los schemas viven en `packages/shared/src/schemas/`. Son la **única** fuente de verdad para validación.

```
shared/src/schemas/
├── ticket.schema.ts      # CreateTicketInput, UpdateTicketInput
├── project.schema.ts
├── auth.schema.ts
└── comment.schema.ts
```

- La API valida los requests con estos schemas (middleware de Zod).
- El frontend usa los mismos schemas con `react-hook-form` + `@hookform/resolvers/zod`.
- Los tipos TS (`packages/shared/src/types/`) se infieren de los schemas con `z.infer<>` — no escribir interfaces duplicadas a mano.

---

## Reglas de negocio críticas

Estas reglas son **no negociables**. Cualquier cambio requiere aprobación del Product Owner.
Referencia completa: `Specs-MiniJira/compact-backlog.md` sección "Reglas Críticas".

### Soft delete universal

Nunca ejecutar `DELETE` en `Ticket` ni en `Project`. Usar `archived_at = NOW()`.
Los registros con `archived_at IS NOT NULL` solo son visibles con filtro explícito.

### AuditLog obligatorio en cambios de estado

Cada transición de `status` en un ticket **debe** insertar una fila en `AuditLog`:
```
{ ticket_id, field: 'status', old_value, new_value, actor_id, timestamp }
```
El `AuditLog` es inmutable — sin `UPDATE` ni `DELETE` sobre esa tabla.

### Pessimistic locking

Cualquier operación de **edición de campos** o **cambio de estado** de un ticket requiere:
1. Verificar que existe un `TicketLock` activo con `locked_by = usuario_actual` y `expires_at > NOW()`.
2. Si no existe o expiró → responder `409 Conflict`.
3. TTL del lock: `LOCK_TIMEOUT_MINUTES` (env var, default 15).

Los comentarios **no** requieren ni respetan el lock.

### RBAC por proyecto

Antes de cualquier operación sobre un ticket, verificar que el usuario tiene una fila en `ProjectMember` para ese `project_id`. Sin esa fila → `403 Forbidden`.

| Acción | Rol requerido |
|---|---|
| Crear ticket | USER o ADMIN |
| Editar ticket propio / cambiar estado | USER (solo tickets asignados) |
| Editar cualquier ticket | ADMIN |
| Archivar ticket | ADMIN |
| Asignar / reasignar usuarios | ADMIN |
| Eliminar comentario ajeno | ADMIN |

---

## Variables de entorno

| Variable | Alcance | Descripción |
|---|---|---|
| `DATABASE_URL` | api | Connection string PostgreSQL |
| `JWT_SECRET` | api | Firma de access tokens |
| `JWT_REFRESH_SECRET` | api | Firma de refresh tokens |
| `RESEND_API_KEY` | api | Envío de emails transaccionales |
| `LOCK_TIMEOUT_MINUTES` | api | TTL del pessimistic lock (default: 15) |
| `VITE_API_URL` | web | Base URL del backend (e.g. http://localhost:3000) |

Copiar `.env.example` en `apps/api/.env` y `apps/web/.env.local` al hacer setup inicial.

---

## Referencias

| Documento | Contenido |
|---|---|
| `Base-Specs/specs.md` | PRD completo, reglas de negocio, out-of-scope |
| `Base-Specs/architecture.md` | Diagrama C4, decisiones de diseño |
| `Base-Specs/er.md` | Diagrama entidad-relación |
| `Base-Specs/adr.md` | Architecture Decision Records |
| `Specs-MiniJira/compact-backlog.md` | Historias de usuario priorizadas (P0→P2) |
| `Prototype/styles.css` | Design system CSS completo |
