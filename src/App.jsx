import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Register from './components/Register/Register'
import Counter from './components/Count/Counter'
import NewTable from './components/Newtable/Newtable'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>

    <Routes>
      <Route path='/c' element={<Counter/>}/>
      <Route path='/r' element={<Register/>}/>
      <Route path='/t' element={<NewTable/>}/>
    </Routes>
    </>
  )
}

export default App
