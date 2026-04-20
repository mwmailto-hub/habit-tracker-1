// FR006: Total Progress Tracking
// + Reset All Progress Action (damit der Name "Actions" zutrifft)
const ProgressActions = ({ habits, resetAllProgress }) => {
  // Lektion 6: filter().length für completed
  const completedHabits = habits.filter((habit) => habit.count >= habit.goal).length
  const totalHabits = habits.length

  // Prozent-Berechnung nur wenn Habits existieren (kein /0)
  const percent = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0

  return (
    <div className="progress-actions">
      <div className="progress-summary">
        <p className="progress-text">
          Completed: <strong>{completedHabits} / {totalHabits}</strong>
        </p>
        <p className="progress-percent">{percent}%</p>
      </div>
      {/* Reset-Button nur zeigen, wenn es überhaupt Habits gibt */}
      {totalHabits > 0 && (
        <button className="btn btn-reset" onClick={resetAllProgress}>
          Reset All Progress
        </button>
      )}
    </div>
  )
}

export default ProgressActions
