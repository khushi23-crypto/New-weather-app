import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleUnit } from '../features/prefsSlice';

function ToggleUnit() {
  const dispatch = useDispatch();
  const unit = useSelector((state) => state.prefs.unit);

  return (
    <button onClick={() => dispatch(toggleUnit())} className="toggle-btn">
      {unit === 'metric' ? '°C' : '°F'}
    </button>
  );
}

export default ToggleUnit;
