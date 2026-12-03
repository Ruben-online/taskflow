import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  ListTodo,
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
]

function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <img
            src="/favicon.svg?v=3"
            alt="Logotipo de TaskFlow"
            className="brand-icon"
          />

          <div>
            <span className="brand-name">TaskFlow</span>

            <span className="brand-caption">
              Gestión de tareas
            </span>
          </div>
        </div>

        <nav
          className="navigation"
          aria-label="Navegación principal"
        >
          {navigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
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
          <p>Organiza tus tareas.</p>
          <p>Simplifica tu día.</p>
        </div>
      </aside>

      <div className="main-layout">
        <header className="mobile-header">
          <div className="brand">
            <img
              src="/favicon.svg?v=3"
              alt="Logotipo de TaskFlow"
              className="brand-icon"
            />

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