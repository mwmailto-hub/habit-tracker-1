import HabitListItem from './HabitListItem'

const HabitList = ({ habits, increment, decrement }) => {
  // Lektion 5: Early return als Conditional Rendering
  if (habits.length === 0) {
    return <p className="empty-state">No habits yet. Add one above!</p>
  }

  // Lektion 6: Rendering Lists mit .map() + stabilem key
  return (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitListItem
          key={habit.id}
          habit={habit}
          increment={increment}
          decrement={decrement}
        />
      ))}
    </ul>
  )
}

export default HabitList
