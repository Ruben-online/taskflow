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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="/tareas" element={<Tasks />} />

          <Route path="/tareas/nueva" element={<AddTask />} />

          <Route path="/tareas/:id" element={<TaskDetails />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App