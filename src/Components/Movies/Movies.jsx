import React, { useContext } from 'react'
import NameContext from '../ContextApi/ContextApi';
import { NavLink } from 'react-router-dom';
import './Movies.css';
const Movies = () => {
  const { movie } = useContext(NameContext);

  const addToWatchlist = (movieObj) => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];

    if (!watchlist.some(m => m.imdbID === movieObj.imdbID)) {
      watchlist.push(movieObj);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      alert('Added to Watchlist!');
    } else {
      alert('Already in Watchlist!');
    }
  };
  if (!movie || movie.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <>
      <section className="movie-page">
        <div className="container grid grid-4-col">
          {movie.map((currentmovie) => {
            const { imdbID, Title, Poster, Year } = currentmovie;
            return (
              <div key={imdbID} className="card">
                <div className="card-info">
                  <h2 className="title"> {Title.length > 25 ? `${Title.slice(0, 25)}...` : Title}</h2>
                  <img src={Poster} alt={Title} />
                  <p id="year">{Year}</p>
                  <div className="btn-Watchlist-details">
                  <button onClick={() => addToWatchlist(currentmovie)}>
                    Add to Watchlist
                  </button>
                  <NavLink to={`../movie/${imdbID}`}>
                    <button>View Details</button>
                  </NavLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  )
}

export default Movies;