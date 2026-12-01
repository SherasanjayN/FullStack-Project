function TaskCard({ name, count }) {
  return (
    <article className="task-card">
      <h2>Total Students</h2>
      <div className="student-emoji" role="img" aria-label="Student">
        🎓
      </div>
      <p className="student-name">{name}</p>
      <p className="student-count">{count}</p>
    </article>
  )
}

export default TaskCard
