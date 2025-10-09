import React from 'react'
import NameContext from '../ContextApi/ContextApi'
import Movies from '../Movies/Movies'
import Search from '../Search/Search'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
    // const name=useContext(NameContext); 
  return (
    <>
    <div className="watchList">
      <Link to="/Watchlist">Go to Watchlist</Link>
    </div>
    <Search/> 
    <Movies/>
    </>
  )
}

export default Home