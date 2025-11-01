import React, { useState } from 'react';
import { useGeocodeQuery } from '../api/weatherApi';

function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('');
  const { data, error, isLoading } = useGeocodeQuery(query, {
    skip: query.length < 3, // only call API when at least 3 letters
  });

  return (
    <div className="searchbar" style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: '8px',
          width: '250px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />

      {/* Show loading / error / results safely */}
      {isLoading && <div>Loading...</div>}
      {error && <div>Error loading cities</div>}

      {Array.isArray(data) && data.length > 0 ? (
        <ul
          className="suggestions"
          style={{
            listStyle: 'none',
            marginTop: '10px',
            padding: '0',
            border: '1px solid #ddd',
            borderRadius: '6px',
            maxWidth: '260px',
            background: '#fff',
          }}
        >
          {data.map((city, i) => (
            <li
              key={i}
              onClick={() => {
                onSelect({ name: city.name, lat: city.lat, lon: city.lon });
                setQuery(''); // clear input after selecting
              }}
              style={{
                padding: '8px',
                borderBottom: '1px solid #eee',
                cursor: 'pointer',
              }}
            >
              {city.name} ({city.country})
            </li>
          ))}
        </ul>
      ) : (
        query.length >= 3 &&
        !isLoading &&
        !error && <div style={{ marginTop: '8px' }}>No results found</div>
      )}
    </div>
  );
}

export default SearchBar;
