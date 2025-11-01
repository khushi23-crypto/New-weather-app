import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function HourlyChart({ data }) {
  const formatted = data.slice(0, 12).map((h) => ({
    time: new Date(h.dt * 1000).getHours() + ':00',
    temp: h.temp,
  }));

  return (
    <div className="chart">
      <h3>Hourly Temp</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={formatted}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#ff7300" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HourlyChart;
