import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../features/favoritesSlice';

function FavoriteButton({ city }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const isFav = favorites.some((f) => f.name === city.name);

  const toggleFav = () => {
    if (isFav) dispatch(removeFavorite(city));
    else dispatch(addFavorite(city));
  };

  return (
    <button onClick={toggleFav} className="fav-btn">
      {isFav ? '❤️Remove' : '🤍 Add'}
    </button>
  );
}

export default FavoriteButton;
