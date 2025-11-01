import React from 'react';
import { Link } from 'react-router-dom';
import { useGetWeatherByCityQuery } from '../api/weatherApi';
import FavoriteButton from './FavoriteButton';

function CityCard({ city }) {
  const { data, error, isLoading } = useGetWeatherByCityQuery(city.name);

  if (isLoading) return <div className="card">Loading...</div>;
  if (error) return <div className="card">Error loading {city.name}</div>;

  const weather = data?.weather?.[0];
  const temp = Math.round(data?.main?.temp);

  return (
    <div className="card">
      <h3>{data.name}</h3>
      <p>{weather?.main}</p>
      <p>{temp}°C</p>
      <Link to={`/city/${data.coord.lat}/${data.coord.lon}/${data.name}`}>
        Details
      </Link>
      <FavoriteButton city={{ name: data.name }} />
    </div>
  );
}

export default CityCard;
