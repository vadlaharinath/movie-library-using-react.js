import React, { useContext } from 'react'
import NameContext from '../ContextApi/ContextApi';

const Search = () => {
  const { query, setQuery, error } = useContext(NameContext);
  return (
    <section className='search-section'>
      <h2>Search Your Movie</h2>
      <form onSubmit={(e) => { e.preventDefault }}>
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder='Search Movie' />
      </form>
      <div className='card-error'>
        {(error.show && query)&& <p>{error.msg}</p>}
      </div>
    </section>
  )
}

export default Search