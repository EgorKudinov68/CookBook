import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import { recipes as initialRecipes } from '../features/recipes/recipesData';
import RecipeCard from '../components/RecipeCard/RecipeCard';
import './HomePage.css';

function FavoritesPage() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.items
  );

  let customRecipes = [];

  try {
    customRecipes = JSON.parse(
      localStorage.getItem('customRecipes') || '[]'
    );
  } catch (error) {
    console.error('Ошибка загрузки рецептов:', error);
  }

  const allRecipes = [...initialRecipes, ...customRecipes];

  const favoriteRecipes = allRecipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  function handleToggleFavorite(id) {
    dispatch(toggleFavorite(id));
  }

  return (
    <main className="app-main">
      <section className="recipes-section">
        <div className="section-heading">
          <div>
            <h2>Избранные рецепты</h2>
            <p>Твои любимые блюда в одном месте</p>
          </div>
        </div>

        {favoriteRecipes.length > 0 ? (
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
            <span>❤️</span>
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

