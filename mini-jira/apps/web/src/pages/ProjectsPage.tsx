import { useNavigate } from 'react-router-dom'
import { PROJECTS, PROJECT_MEMBERS, USERS, TICKETS } from '../lib/mock-data'
import { AppLayout } from '../components/organisms/AppLayout'
import { TopBar }    from '../components/organisms/TopBar'
import { SideBar }   from '../components/organisms/SideBar'
import { ProjectCard } from '../components/molecules/ProjectCard'
import { Btn }       from '../components/atoms/Btn'
import { Icons }     from '../components/atoms/Icon'

function memberNames(projectId: string): string[] {
  return PROJECT_MEMBERS
    .filter(pm => pm.project_id === projectId)
    .map(pm => USERS.find(u => u.id === pm.user_id)?.name ?? '')
    .filter(Boolean)
}

function ticketCount(projectId: string): number {
  return TICKETS.filter(t => t.project_id === projectId && t.archived_at === null).length
}

export default function ProjectsPage() {
  const navigate = useNavigate()
  const activeProjects = PROJECTS.filter(p => p.archived_at === null)

  return (
    <AppLayout
      topbar={
        <TopBar
          breadcrumbs={[{ label: 'Proyectos' }]}
          actions={
            <Btn variant="primary" size="sm" onClick={() => {}}>
              <Icons.Plus size={13} /> Nuevo proyecto
            </Btn>
          }
        />
      }
      sidebar={<SideBar />}
    >
      <div className="page-head">
        <h1>Proyectos</h1>
        <p className="sub">{activeProjects.length} proyectos activos</p>
      </div>

      <div style={{ padding: '24px 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {activeProjects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            memberNames={memberNames(project.id)}
            ticketCount={ticketCount(project.id)}
            onClick={() => navigate(`/projects/${project.id}/board`)}
          />
        ))}
      </div>
    </AppLayout>
  )
}
