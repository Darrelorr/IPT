import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Students from './pages/Students'
import Users from './pages/users'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
