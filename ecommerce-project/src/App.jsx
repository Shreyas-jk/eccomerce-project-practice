import { HomePage } from './pages/HomePage'
import './App.css'
import { Routes, Route } from 'react-router'

function App() {


  return (
    <Routes>
      <Route 
        index
        element={<HomePage />}
      />
      <Route
        path="/"
        element={<div>Test page</div>}
      />
    </ Routes>
  )
}

export default App
