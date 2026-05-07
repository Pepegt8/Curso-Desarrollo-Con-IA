import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage        from './LoginPage'
import ProjectsPage     from './ProjectsPage'
import BoardPage        from './BoardPage'
import TicketDetailPage from './TicketDetailPage'
import DashboardPage    from './DashboardPage'
import ArchivedPage     from './ArchivedPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login"                             element={<LoginPage />} />
      <Route path="/projects"                          element={<ProjectsPage />} />
      <Route path="/projects/:projectId/board"         element={<BoardPage />} />
      <Route path="/projects/:projectId/tickets/:id"  element={<TicketDetailPage />} />
      <Route path="/projects/:projectId/dashboard"    element={<DashboardPage />} />
      <Route path="/archived"                          element={<ArchivedPage />} />
      <Route path="*"                                  element={<Navigate to="/projects" replace />} />
    </Routes>
  )
}
