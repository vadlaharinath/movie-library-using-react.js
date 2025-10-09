import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './SingleMovie.css';

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;

const SingleMovie = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`${API_URL}&i=${id}`);
      const data = await res.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <div className="loading">Loading...</div>;

  return (


      <div className="single-card">
        <div className="single-card-info">
          <div id="h2">
            {/* <h2>{movie.Title}</h2> */}
            <h2 className="title">{movie.Title.length>25 ? `${movie.Title.slice(0,25)}...`:movie.Title}</h2>
          </div>
          <div id="img">
            <img className="single-img" src={movie.Poster} alt={movie.Title} />
          </div>
          <div id="p">
            <p>{movie.Year}</p>
          </div>
          <div id="button">
            <button className="sindle-btn" onClick={() => navigate('/')}>Back</button>
          </div>

        </div>
      </div>

  );
};

export default SingleMovie;