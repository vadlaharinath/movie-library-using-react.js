import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Components/Home/Home'
import SingleMovie from './Components/SingleMovie/SingleMovie' 
import Movies from './Components/Movies/Movies'
import Watchlist from './Components/Watchlist/Watchlist';

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='Home' element={<Home/>}/>
      <Route path="Movie/:id" element={<SingleMovie/>}/>
      <Route path="*" element={<h1 className="error">404 Error Page Not Found</h1>}/>
      <Route path="Movies" element={<Movies/>}/>
      <Route path="Watchlist" element={<Watchlist/>}/>
    </Routes>

    </>
  )
}

export default App
