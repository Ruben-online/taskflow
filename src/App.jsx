import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Layout from './components/Layout'
import Home from './pages/Home'
import Tasks from './pages/Tasks'
import AddTask from './pages/AddTask'
import TaskDetails from './pages/TaskDetails'

import { useTasks } from './hooks/useTasks'

function App() {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    getTaskById,
    stats,
  } = useTasks()

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Home
                tasks={tasks}
                stats={stats}
              />
            }
          />

          <Route
            path="/tareas"
            element={
              <Tasks
                tasks={tasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="/tareas/nueva"
            element={
              <AddTask addTask={addTask} />
            }
          />

          <Route
            path="/tareas/:id"
            element={
              <TaskDetails
                getTaskById={getTaskById}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App