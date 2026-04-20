// FR005: Progress Counter
// FR007: Completion Tracking (conditional style bei count === goal)
const HabitListItem = ({ habit, increment, decrement }) => {
  const isCompleted = habit.count >= habit.goal

  // Lektion 5: Conditional Rendering via Ternary für className
  const itemClassName = isCompleted ? 'habit-item habit-item--completed' : 'habit-item'

  return (
    <li className={itemClassName}>
      <div className="habit-info">
        <span className="habit-name">{habit.name}</span>
        <span className="habit-count">
          {habit.count} / {habit.goal}
        </span>
      </div>
      <div className="habit-buttons">
        <button
          className="btn btn-counter"
          onClick={() => decrement(habit.id)}
          disabled={habit.count === 0}
        >
          −
        </button>
        <button
          className="btn btn-counter"
          onClick={() => increment(habit.id)}
          disabled={isCompleted}
        >
          +
        </button>
      </div>
    </li>
  )
}

export default HabitListItem
