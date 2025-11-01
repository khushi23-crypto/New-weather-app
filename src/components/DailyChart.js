import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function DailyChart({ data }) {
  const formatted = data.slice(0, 7).map((d) => ({
    day: new Date(d.dt * 1000).toLocaleDateString('en', { weekday: 'short' }),
    temp: d.temp.day,
  }));

  return (
    <div className="chart">
      <h3>7-Day Forecast</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={formatted}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="temp" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DailyChart;
