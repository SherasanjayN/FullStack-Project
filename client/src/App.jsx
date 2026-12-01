import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import TaskCard from './components/TaskCard.jsx'
import api from './config/axiosConfig.js'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Online Student Campus Connect'

    api.get('/api/students')
      .then((response) => setStudents(response.data))
      .catch(() => setError('Unable to load students. Make sure the backend server is running.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="dashboard-layout">
      <Navbar />
      <Sidebar />

      <main className="dashboard-main">
        <h1>Dashboard</h1>
        <section className="student-cards" aria-label="Student totals">
          {loading && <p>Loading students...</p>}
          {error && <p role="alert">{error}</p>}
          {!loading && !error && students.map((student) => (
            <TaskCard
              key={student.name}
              name={student.name}
              count={student.count}
            />
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
