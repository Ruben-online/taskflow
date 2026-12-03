import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  ListTodo,
  PlusCircle,
  CheckCheck,
} from 'lucide-react'

import '../styles/layout.css'

const navigation = [
  {
    name: 'Inicio',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Mis tareas',
    path: '/tareas',
    icon: ListTodo,
  },
  {
    name: 'Agregar',
    path: '/tareas/nueva',
    icon: PlusCircle,
  },
]

function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <CheckCheck size={25} />
          </div>

          <div>
            <span className="brand-name">TaskFlow</span>
            <span className="brand-caption">Gestión de tareas</span>
          </div>
        </div>

        <nav className="navigation" aria-label="Navegación principal">
          {navigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path !== '/tareas'}
              className={({ isActive }) =>
                `navigation-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={22} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>Organiza tus tareas,</p>
          <p>Simplifica tu día.</p>
        </div>
      </aside>

      <div className="main-layout">
        <header className="mobile-header">
          <div className="brand">
            <div className="brand-icon">
              <CheckCheck size={24} />
            </div>

            <span className="brand-name">TaskFlow</span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout