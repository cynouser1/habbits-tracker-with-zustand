import './App.css'
import AddHabbit from './components/AddHabbit'
import HabbitList from './components/HabbitList'
import HabbitStatistics from './components/HabbitStatistics'

function App() {

  // https://github.com/piyush-eon/zustand-tutorial

  return (
    <div className='App max-w-3xl mx-auto p-4'>
      <h1 className='text-4xl'>Habit Tracker</h1>
      <AddHabbit />
      <HabbitList />
      <HabbitStatistics />
    </div>
  )
}

export default App
