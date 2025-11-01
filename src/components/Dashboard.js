import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import SearchBar from './SearchBar';
import CityCard from './CityCard';

function Dashboard() {
  const favorites = useSelector((state) => state.favorites);
  const [cities, setCities] = useState(favorites);

  const handleSelect = (city) => {
  setCities((prev) =>
    prev.some((c) => c.name === city.name) ? prev : [...prev, city]
  );
};

  return (
    <div>
      <SearchBar onSelect={handleSelect} />
      <div className="dashboard">
        {cities.map((city, i) => (
          <CityCard key={i} city={city} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
