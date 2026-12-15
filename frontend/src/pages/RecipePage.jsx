
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  getRecipeById,
  updateRecipe,
  deleteRecipe
} from '../services/recipeService';
import './RecipePage.css';
import './AddRecipePage.css';

function parseList(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (!value) {
    return [];
  }

  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

function RecipeEditForm({ recipe, onSave, onCancel }) {
  const [title, setTitle] = useState(recipe.title || '');
  const [description, setDescription] = useState(recipe.description || '');
  const [image, setImage] = useState(recipe.image || '');
  const [time, setTime] = useState(String(recipe.cooking_time || ''));
  const [difficulty, setDifficulty] = useState(recipe.difficulty || 'easy');

  const [ingredients, setIngredients] = useState(
    parseList(recipe.ingredients).length
      ? parseList(recipe.ingredients)
      : ['']
  );

  const [steps, setSteps] = useState(
    parseList(recipe.instructions).length
      ? parseList(recipe.instructions)
      : ['']
  );

  function updateList(list, setList, index, value) {
    setList(list.map((item, i) => i === index ? value : item));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !time ||
      ingredients.every((item) => !item.trim()) ||
      steps.every((item) => !item.trim())
    ) {
      alert('Заполни все обязательные поля.');
      return;
    }

    const updatedRecipe = {
      title: title.trim(),
      description: description.trim(),
      image: image.trim() || '/images/recipe-placeholder.jpg',
      cooking_time: Number(time),
      difficulty,
      ingredients: ingredients.filter((item) => item.trim()).join('\n'),
      instructions: steps.filter((item) => item.trim()).join('\n')
    };

    try {
      await updateRecipe(recipe.id, updatedRecipe);
      alert('Рецепт успешно обновлён!');
      onSave();
    } catch (error) {
      console.error('Ошибка обновления рецепта:', error);

      if (error.response?.status === 403) {
        alert('Ты не можешь редактировать чужой рецепт.');
      } else {
        alert('Не удалось сохранить изменения.');
      }
    }
  }

  return (
    <form className="add-recipe-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="edit-title">Название блюда *</label>
        <input
          id="edit-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="edit-description">Описание *</label>
        <textarea
          id="edit-description"
          rows="3"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="edit-image">Ссылка на фотографию</label>
        <input
          id="edit-image"
          type="text"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="edit-time">Время приготовления (мин.) *</label>
          <input
            id="edit-time"
            type="number"
            min="1"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-difficulty">Сложность</label>
          <select
            id="edit-difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          >
            <option value="easy">Лёгкая</option>
            <option value="medium">Средняя</option>
            <option value="hard">Сложная</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Ингредиенты *</label>

        {ingredients.map((ingredient, index) => (
          <div className="dynamic-field" key={index}>
            <input
              type="text"
              value={ingredient}
              onChange={(event) =>
                updateList(ingredients, setIngredients, index, event.target.value)
              }
              placeholder="Например, Мука — 200 г"
            />

            {ingredients.length > 1 && (
              <button
                type="button"
                className="remove-field"
                onClick={() =>
                  setIngredients(ingredients.filter((_, i) => i !== index))
                }
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="add-field"
          onClick={() => setIngredients([...ingredients, ''])}
        >
          + Добавить ингредиент
        </button>
      </div>

      <div className="form-group">
        <label>Приготовление *</label>

        {steps.map((step, index) => (
          <div className="dynamic-field" key={index}>
            <textarea
              rows="2"
              value={step}
              onChange={(event) =>
                updateList(steps, setSteps, index, event.target.value)
              }
              placeholder={`Шаг ${index + 1}`}
            />

            {steps.length > 1 && (
              <button
                type="button"
                className="remove-field"
                onClick={() =>
                  setSteps(steps.filter((_, i) => i !== index))
                }
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="add-field"
          onClick={() => setSteps([...steps, ''])}
        >
          + Добавить шаг
        </button>
      </div>

      <div className="edit-recipe-actions">
        <button type="submit" className="submit-recipe">
          Сохранить изменения
        </button>

        <button
          type="button"
          className="reset-filters"
          onClick={onCancel}
        >
          Отмена
        </button>
      </div>
    </form>
  );
}

function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadRecipe() {
    try {
      setLoading(true);
      setError('');

      const data = await getRecipeById(id);
      setRecipe(data);

      const token = localStorage.getItem('token');

      if (token) {
        try {
          const { data: user } = await (
            await import('../services/api')
          ).default.get('/api/me');

          setCurrentUser(user);
        } catch {
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
    } catch (error) {
      console.error('Ошибка загрузки рецепта:', error);
      setError('Не удалось загрузить рецепт.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecipe();
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      `Вы действительно хотите удалить рецепт «${recipe.title}»?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteRecipe(recipe.id);
      alert('Рецепт успешно удалён!');
      navigate('/');
    } catch (error) {
      console.error('Ошибка удаления:', error);

      if (error.response?.status === 403) {
        alert('Ты не можешь удалить чужой рецепт.');
      } else {
        alert('Не удалось удалить рецепт.');
      }
    }
  }

  const difficultyNames = {
    easy: 'Лёгкая',
    medium: 'Средняя',
    hard: 'Сложная'
  };

  if (loading) {
    return <main className="recipe-page"><p>Загружаем рецепт...</p></main>;
  }

  if (error || !recipe) {
    return (
      <main className="recipe-page">
        <h2>{error || 'Рецепт не найден'}</h2>
        <Link to="/">Вернуться на главную</Link>
      </main>
    );
  }

  const isOwner =
    currentUser && Number(currentUser.id) === Number(recipe.owner_id);

  return (
    <main className="recipe-page">
      <Link to="/" className="recipe-page__back">
        ← Все рецепты
      </Link>

      {isEditing ? (
        <>
          <h1>Редактирование рецепта</h1>

          <RecipeEditForm
            key={recipe.id}
            recipe={recipe}
            onSave={async () => {
              setIsEditing(false);
              await loadRecipe();
            }}
            onCancel={() => setIsEditing(false)}
          />
        </>
      ) : (
        <>
          <section className="recipe-details">
            <img
              src={recipe.image || '/images/recipe-placeholder.jpg'}
              alt={recipe.title}
              className="recipe-details__image"
            />

            <div className="recipe-details__content">
              <h1>{recipe.title}</h1>

              <p className="recipe-details__description">
                {recipe.description}
              </p>

              <div className="recipe-details__info">
                <span>🕒 {recipe.cooking_time} минут</span>
                <span>
                  🍴 {difficultyNames[recipe.difficulty] || recipe.difficulty}
                </span>
              </div>
            </div>
          </section>

          {isOwner && (
            <div className="edit-recipe-actions">
              <button
                type="button"
                className="submit-recipe"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Редактировать рецепт
              </button>

              <button
                type="button"
                className="delete-recipe-button"
                onClick={handleDelete}
              >
                🗑️ Удалить рецепт
              </button>
            </div>
          )}

          <section className="recipe-details__section">
            <h2>Ингредиенты</h2>

            {parseList(recipe.ingredients).length > 0 ? (
              <ul>
                {parseList(recipe.ingredients).map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            ) : (
              <p>Ингредиенты пока не добавлены.</p>
            )}
          </section>

          <section className="recipe-details__section">
            <h2>Приготовление</h2>

            {parseList(recipe.instructions).length > 0 ? (
              <ol>
                {parseList(recipe.instructions).map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            ) : (
              <p>Шаги приготовления пока не добавлены.</p>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default RecipePage;



