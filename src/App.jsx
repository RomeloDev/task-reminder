import { useState } from 'react'
import AddTask from './components/AddTask'
import TaskList from './components/TaskList'

function App() {

  const [refresh, setRefresh] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">📝 Task Reminder App</h1>
      <AddTask onTaskAdded={() => setRefresh(!refresh)} />
      <TaskList refresh={refresh} />
    </div>
  )
}

export default App
