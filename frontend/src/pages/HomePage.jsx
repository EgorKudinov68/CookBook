import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite, fetchFavorites } from '../features/favorites/favoritesSlice';
import './HomePage.css';
import RecipeCard from '../components/RecipeCard/RecipeCard';
import { getRecipes } from '../services/recipeService';

function HomePage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [time, setTime] = useState('all');

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.items
  );

  useEffect(() => {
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
        setError('Не удалось загрузить рецепты. Проверь работу сервера.');
      } finally {
        setLoading(false);
      }
    }

    loadRecipes();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      dispatch(fetchFavorites());
    }
  }, [dispatch]);

  function handleSearch(event) {
    event.preventDefault();
  }

  function handleToggleFavorite(id) {
    dispatch(toggleFavorite(id));
  }

  const filteredRecipes = recipes.filter((recipe) => {
    const searchText = search.toLowerCase();

    const ingredientsText = Array.isArray(recipe.ingredients)
      ? recipe.ingredients.join(' ')
      : recipe.ingredients || '';

    const matchesSearch =
      (recipe.title || '').toLowerCase().includes(searchText) ||
      (recipe.description || '').toLowerCase().includes(searchText) ||
      ingredientsText.toLowerCase().includes(searchText);

    const matchesDifficulty =
      difficulty === 'all' || recipe.difficulty === difficulty;

    const matchesTime =
      time === 'all' || recipe.time <= Number(time);

    return matchesSearch && matchesDifficulty && matchesTime;
  });

  return (
    <main className="app-main">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            🍽️ ТВОЯ КУЛИНАРНАЯ КНИГА
          </span>

          <h1>
            Готовить вкусно —
            <br />
            это просто!
          </h1>

          <p>
            Открывай новые рецепты, сохраняй любимые блюда
            и делись своими кулинарными шедеврами.
          </p>

          <form className="search-form" onSubmit={handleSearch}>
            <span className="search-icon">🔍</span>

            <input
              type="text"
              placeholder="Найди рецепт или ингредиент..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <button type="submit">Найти рецепт</button>
          </form>
        </div>

        <div className="hero-decoration">
          <span>🥗</span>
          <span>🍝</span>
          <span>🥑</span>
        </div>
      </section>

      <section className="filters-section">
        <div className="section-heading">
          <div>
            <h2>Найди свой рецепт</h2>
            <p>Подбери блюдо по своим предпочтениям</p>
          </div>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label htmlFor="difficulty">Сложность</label>

            <select
              id="difficulty"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
            >
              <option value="all">Любая</option>
              <option value="easy">Лёгкая</option>
              <option value="medium">Средняя</option>
              <option value="hard">Сложная</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="time">Время приготовления</label>

            <select
              id="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
            >
              <option value="all">Любое время</option>
              <option value="30">До 30 минут</option>
              <option value="60">До 60 минут</option>
              <option value="90">До 90 минут</option>
            </select>
          </div>

          <button
            className="reset-filters"
            type="button"
            onClick={() => {
              setDifficulty('all');
              setTime('all');
              setSearch('');
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      </section>

      <section className="recipes-section">
        <div className="section-heading">
          <div>
            <h2>Популярные рецепты</h2>
            <p>Вкусные идеи для твоего следующего блюда</p>
          </div>
        </div>

        {loading ? (
          <p>Загружаем рецепты...</p>
        ) : error ? (
          <div className="recipes-placeholder">
            <p>{error}</p>
          </div>
        ) : filteredRecipes.length > 0 ? (
          <div className="recipes-grid">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={favorites.includes(recipe.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="recipes-placeholder">
            <span>🔍</span>
            <p>Рецепты не найдены. Попробуй изменить фильтры.</p>
          </div>
        )}
      </section>

    </main>
  );
}

export default HomePage;



