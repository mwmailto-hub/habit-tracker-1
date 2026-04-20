import { useState, useEffect } from 'react'
import Header from './components/Header'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import ProgressActions from './components/ProgressActions'

// Keyword → Hintergrundbild
// Kursregel: konstante Daten außerhalb der Component definieren
const BACKGROUND_IMAGES = {
  default: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  water: 'https://images.unsplash.com/photo-1546587348-d12660c30c50?w=1920&q=80',
  fruit: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=1920&q=80',
  exercise: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80',
  sleep: 'https://images.unsplash.com/photo-1531353826977-0941b4779a1c?w=1920&q=80',
  read: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1920&q=80',
}

const getKeyword = (name) => {
  const lower = name.toLowerCase()
  if (lower.includes('water') || lower.includes('wasser')) return 'water'
  if (lower.includes('fruit') || lower.includes('obst') || lower.includes('früchte')) return 'fruit'
  if (lower.includes('exercise') || lower.includes('sport') || lower.includes('gym')) return 'exercise'
  if (lower.includes('sleep') || lower.includes('schlaf')) return 'sleep'
  if (lower.includes('read') || lower.includes('lesen') || lower.includes('buch')) return 'read'
  return 'default'
}

const App = () => {
  // FR008: State Management
  // FR009: Lazy-Initializer liest aus localStorage beim ersten Render
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits')
    return saved ? JSON.parse(saved) : []
  })

  const [background, setBackground] = useState(BACKGROUND_IMAGES.default)

  // FR009: Bei jeder Änderung in localStorage persistieren
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  // FR004: Habit erstellen
  const addHabit = (name, goal) => {
    const newHabit = {
      id: Date.now(),
      name,
      goal: Number(goal),
      count: 0,
    }
    // Kursregel Lektion 12: Updater-Funktion bei Array erweitern
    setHabits(prev => [...prev, newHabit])
  }

  // FR005: Increment (mit Grenze bei goal)
  const increment = (id) => {
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id === id && habit.count < habit.goal) {
          // Hintergrund passend zum Habit setzen
          setBackground(BACKGROUND_IMAGES[getKeyword(habit.name)])
          return { ...habit, count: habit.count + 1 }
        }
        return habit
      })
    )
  }

  // FR005: Decrement (mit Grenze bei 0)
  const decrement = (id) => {
    setHabits(prev =>
      prev.map(habit => {
        if (habit.id === id && habit.count > 0) {
          setBackground(BACKGROUND_IMAGES[getKeyword(habit.name)])
          return { ...habit, count: habit.count - 1 }
        }
        return habit
      })
    )
  }

  // Reset All Progress: setzt alle counts zurück auf 0
  const resetAllProgress = () => {
    setHabits(prev => prev.map(habit => ({ ...habit, count: 0 })))
  }

  // Einziger Inline-Style: dynamischer Hintergrund
  // Kursregel: Inline Styles für dynamische Werte = ✅
  const backgroundStyle = {
    backgroundImage: `url(${background})`,
  }

  return (
    <div className="app" style={backgroundStyle}>
      <div className="glass-card">
        <Header />
        <ProgressActions habits={habits} resetAllProgress={resetAllProgress} />
        <HabitForm addHabit={addHabit} />
        <HabitList
          habits={habits}
          increment={increment}
          decrement={decrement}
        />
      </div>
    </div>
  )
}

export default App
