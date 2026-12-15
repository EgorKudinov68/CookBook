import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';


export const fetchFavorites = createAsyncThunk(
  'favorites/fetchFavorites',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/favorites');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || 'Не удалось загрузить избранное'
      );
    }
  }
);


export const toggleFavorite = createAsyncThunk(
  'favorites/toggleFavorite',
  async (recipeId, { getState, rejectWithValue }) => {
    try {
      const favorites = getState().favorites.items;
      const isFavorite = favorites.includes(recipeId);

      if (isFavorite) {
        await api.delete(`/api/favorites/${recipeId}`);
      } else {
        await api.post(`/api/favorites/${recipeId}`);
      }

      return {
        recipeId,
        isFavorite: !isFavorite,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || 'Не удалось изменить избранное'
      );
    }
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { items: [], loading: false, error: null },
  reducers: {
    clearFavorites: (state) => {
      state.items = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(toggleFavorite.fulfilled, (state, action) => {
        const { recipeId, isFavorite } = action.payload;

        if (isFavorite) {
          if (!state.items.includes(recipeId)) {
            state.items.push(recipeId);
          }
        } else {
          state.items = state.items.filter(
            (id) => id !== recipeId
          );
        }
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;



