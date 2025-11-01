import React from 'react';
import { useParams } from 'react-router-dom';
import { useOneCallQuery } from '../api/weatherApi';
import HourlyChart from './HourlyChart';
import DailyChart from './DailyChart';

function CityDetail() {
  const { lat, lon, name } = useParams();
  const { data, error, isLoading } = useOneCallQuery({ lat, lon });

  if (isLoading) return <div>Loading {name}...</div>;
  if (error) return <div>Error loading data</div>;

if (!data || !data.current) return <div>No data available</div>;

const current = data.current;

  return (
    <div className="detail">
      <h2>{name}</h2>
      <p>Temp: {Math.round(current.temp)}°C</p>
      <p>Humidity: {current.humidity}%</p>
      <p>Wind: {current.wind_speed} m/s</p>
      <HourlyChart data={data.hourly} />
      <DailyChart data={data.daily} />
    </div>
  );
}

export default CityDetail;
