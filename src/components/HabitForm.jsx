import { useState } from 'react'

// FR004: Habit Creation
const HabitForm = ({ addHabit }) => {
  // Kursregel: Controlled Components = value + onChange
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')
  // State für Error statt alert() — nutzt Conditional Rendering (Lektion 5)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validierung ohne alert()
    if (!name.trim()) {
      setError('Please enter a habit name')
      return
    }
    if (!goal || Number(goal) < 1) {
      setError('Please enter a valid goal (min. 1)')
      return
    }

    addHabit(name.trim(), goal)
    setName('')
    setGoal('')
    setError('')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <div className="form-inputs">
        <input
          className="form-input"
          type="text"
          placeholder="Habit name (e.g. Drink water)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="form-input"
          type="number"
          placeholder="Daily goal"
          value={goal}
          min="1"
          onChange={(e) => setGoal(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Add Habit
        </button>
      </div>
      {/* Lektion 5: Conditional Rendering mit && */}
      {error && <p className="form-error">{error}</p>}
    </form>
  )
}

export default HabitForm
