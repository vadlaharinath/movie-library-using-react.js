import React, { useEffect, useState } from 'react'

const NameContext = React.createContext();

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;
const FAMOUS_MOVIES = ["Inception", "Interstellar", "The Dark Knight"];


export const NameProvider = ({ children }) => {
  const [movie, setMovie] = useState([]);
  const [isloading, setIsloading] = useState(true);
  const [error, setError] = useState({ show: false, msg: "" });
  const [query, setQuery] = useState("");
  const fetchMovies = async (url) => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log("data", data);
      if (data.Response === "True") {
        setIsloading(false);
        setMovie(data.Search);
        setError({ show: false, msg: "" });
      }else {
        setError({ show: true, msg: data.Error});

      }

    } catch (error) {
      console.log("error", error);

    }

  }

  useEffect(() => {

    let timeout = setTimeout(() => {
      fetchMovies(`${API_URL} &s=${query}`);
    }, 500);
    return () => clearTimeout(timeout);


  }, [query])


   useEffect(() => {
    const fetchAll = async () => {
      setIsloading(true);
      let results = [];
      for (const name of FAMOUS_MOVIES) {
        const res = await fetch(`${API_URL}&s=${name}`);
        const data = await res.json();
        if (data.Response === "True") {
          results = [...results, ...data.Search];
        }
      }
      setMovie(results);
      setIsloading(false);
    };
    fetchAll();
  }, []);

  return (

    <NameContext.Provider value={{ isloading, error, movie, query, setQuery }}>
      {children}
    </NameContext.Provider>
  )
}

export default NameContext;
