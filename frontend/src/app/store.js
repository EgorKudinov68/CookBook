import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../features/favorites/favoritesSlice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});

store.subscribe(() => {
  try {
    const favorites = store.getState().favorites.items;

    localStorage.setItem(
      'favorites',
      JSON.stringify(favorites)
    );
  } catch (error) {
    console.error('Ошибка сохранения избранного:', error);
  }
});


