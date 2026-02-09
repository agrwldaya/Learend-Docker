import { useState } from 'react'
import './App.css'
import StudentPage from './studentpage.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
       <StudentPage />
    </div>
  )
}

export default App
