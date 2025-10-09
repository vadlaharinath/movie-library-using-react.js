import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Watchlist.css';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('watchlist')) || [];
    setWatchlist(stored);
  }, []);

  const removeFromWatchlist = (imdbID) => {
    const updated = watchlist.filter(m => m.imdbID !== imdbID);
    setWatchlist(updated);
    localStorage.setItem('watchlist', JSON.stringify(updated));
  };

  return (
    <>
    <div className="back-home">
      <NavLink to="/">&#8592; Back to Home</NavLink>
    </div>
    <section className="watchlist-page">
      <h2 className='heading'>Your Watchlist</h2>
      <div className="container grid grid-4-col">
        {watchlist.length === 0 ? (
          <div className='heading-below'>
          <p >No movies in your watchlist.</p>
          </div>
        ) : (
          watchlist.map(({ imdbID, Title, Poster, Year }) => (
            <div key={imdbID} className="card">
              <div className="card-info">
                <h2 >{Title}</h2>
                <img src={Poster} alt={Title} />
                <p className='year'>{Year}</p>
                <div className="btn-Watchlist-details">
                <NavLink to={`../movie/${imdbID}`}>
                  <button>View Details</button>
                </NavLink>
                <button onClick={() => removeFromWatchlist(imdbID)}>
                  Remove
                </button>
                </div> 
              </div>
            </div>
          ))
        )}
      </div>
    </section>
    </>
  );
};

export default Watchlist;