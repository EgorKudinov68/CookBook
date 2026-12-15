import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  fetchFavorites,
  toggleFavorite,
} from '../features/favorites/favoritesSlice';

import RecipeCard from '../components/RecipeCard/RecipeCard';
import { getRecipes } from '../services/recipeService';

import './HomePage.css';

function FavoritesPage() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.items
  );

  const favoritesLoading = useSelector(
    (state) => state.favorites.loading
  );

  const favoritesError = useSelector(
    (state) => state.favorites.error
  );

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchFavorites());

    async function loadRecipes() {
      try {
        setLoading(true);
        setError('');

        const data = await getRecipes();

        const normalizedRecipes = data.map((recipe) => ({
          ...recipe,
          time: recipe.cooking_time,
        }));

        setRecipes(normalizedRecipes);
      } catch (error) {
        console.error('Ошибка загрузки рецептов:', error);
        setError('Не удалось загрузить рецепты.');
      } finally {
        setLoading(false);
      }
    }

    loadRecipes();
  }, [dispatch]);

  function handleToggleFavorite(id) {
    dispatch(toggleFavorite(id));
  }

  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.some(
      (favoriteId) => String(favoriteId) === String(recipe.id)
    )
  );

  return (
    <main className="app-main">
      <section className="recipes-section">
        <div className="section-heading">
          <div>
            <h2>Избранные рецепты</h2>
            <p>Твои любимые блюда в одном месте</p>
          </div>
        </div>

        {loading || favoritesLoading ? (
          <p>Загружаем избранное...</p>
        ) : error || favoritesError ? (
          <div className="recipes-placeholder">
            <p>{error || favoritesError}</p>
          </div>
        ) : favoriteRecipes.length > 0 ? (
          <div className="recipes-grid">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="recipes-placeholder">
            <span>♥</span>
            <p>
              Пока здесь нет избранных рецептов.
              Добавь понравившиеся блюда!
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default FavoritesPage;



