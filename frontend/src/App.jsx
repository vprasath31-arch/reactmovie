import { useState } from 'react'
import './css/App.css'
import Home from './components/pages/home'
import MovieCard from './components/MovieCard'
import { Route, Routes } from 'react-router-dom'
import Favourites from './components/pages/favourites'
import NavBar from './components/NavBar'


function App() {
  const [count, setCount] = useState(0)

  return <>
  <NavBar />
  <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/favourite' element={<Favourites/>}></Route>
  </Routes>
   
  
  </>
    
}

export default App
