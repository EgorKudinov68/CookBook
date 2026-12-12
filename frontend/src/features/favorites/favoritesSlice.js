import { createSlice } from '@reduxjs/toolkit';

function loadFavorites() {
  try {
    const savedFavorites = localStorage.getItem('favorites');

    if (!savedFavorites) {
      return [];
    }

    const parsedFavorites = JSON.parse(savedFavorites);

    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch (error) {
    console.error('Ошибка загрузки избранного:', error);
    return [];
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',

  initialState: {
    items: loadFavorites(),
  },

  reducers: {
    toggleFavorite: (state, action) => {
      const id = action.payload;

      if (state.items.includes(id)) {
        state.items = state.items.filter(
          (favoriteId) => favoriteId !== id
        );
      } else {
        state.items.push(id);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;

export default favoritesSlice.reducer;

