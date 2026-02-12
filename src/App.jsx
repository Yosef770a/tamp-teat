import { useState, useMemo } from 'react'
import FilterBar from './components/FilterBar'
import UserCardsList from './components/UserCardsList'

const INITIAL_USERS = [
  { name: 'דנה כהן', age: 28, address: 'תל אביב', description: 'מפתחת תוכנה' },
  { name: 'יוסי לוי', age: 35, address: 'חיפה', description: 'מנהל פרויקטים' },
  { name: 'מיכל אברהם', age: 22, address: 'באר שבע', description: 'סטודנטית' },
  { name: 'אבי דוד', age: 41, address: 'תל אביב', description: 'מעצב גרפי' },
  { name: 'רונית שמעון', age: 31, address: 'ירושלים', description: 'רופאה' },
]

const INITIAL_FILTERS = { name: '', age: '', address: '', description: '' }

function App() {
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const filteredUsers = useMemo(() => {
    return INITIAL_USERS.filter((user) => {
      const matchName = !filters.name || user.name.includes(filters.name)
      const matchAge = !filters.age || String(user.age).includes(filters.age)
      const matchAddress = !filters.address || user.address.includes(filters.address)
      const matchDescription = !filters.description || user.description.includes(filters.description)
      return matchName && matchAge && matchAddress && matchDescription
    })
  }, [filters])

  return (
    <div className="max-w-2xl mx-auto p-8 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">משתמשים</h1>
      <FilterBar filters={filters} onFilterChange={setFilters} />
      <UserCardsList users={filteredUsers} />
    </div>
  )
}

export default App
