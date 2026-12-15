import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createRecipe } from '../services/recipeService';
import './AddRecipePage.css';

function AddRecipePage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [time, setTime] = useState('');
  const [difficulty, setDifficulty] = useState('easy');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);

  function updateList(list, setList, index, value) {
    setList(list.map((item, i) => i === index ? value : item));
  }

  function addIngredient() {
    setIngredients([...ingredients, '']);
  }

  function removeIngredient(index) {
    setIngredients(ingredients.filter((_, i) => i !== index));
  }

  function addStep() {
    setSteps([...steps, '']);
  }

  function removeStep(index) {
    setSteps(steps.filter((_, i) => i !== index));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newRecipe = {
      title: title.trim(),
      description: description.trim(),
      ingredients: ingredients
        .filter(item => item.trim())
        .join('\n'),
      instructions: steps
        .filter(item => item.trim())
        .join('\n'),
      cooking_time: Number(time),
      difficulty,
      image: image.trim() || '/images/recipe-placeholder.jpg',
    };

    try {
      await createRecipe(newRecipe);

      alert('Рецепт успешно сохранён!');
      navigate('/');
    } catch (error) {
      console.error('Ошибка при сохранении рецепта:', error);

      if (error.response?.status === 401) {
        alert('Для добавления рецепта необходимо войти в аккаунт.');
        navigate('/login');
      } else {
        alert(
          error.response?.data?.detail ||
          'Не удалось сохранить рецепт. Попробуйте ещё раз.'
        );
      }
    }
  }

  return (
    <main className="recipe-page add-recipe-page">
      <Link to="/" className="recipe-page__back">
        ← На главную
      </Link>

      <div className="add-recipe-heading">
        <h1>Добавить новый рецепт</h1>
        <p>Поделись своим любимым блюдом!</p>
      </div>

      <form className="add-recipe-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Название блюда *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Например, Шоколадный торт"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Описание *</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Расскажи немного о своём блюде"
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Ссылка на фотографию</label>
          <input
            id="image"
            type="text"
            value={image}
            onChange={(event) => setImage(event.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="time">Время приготовления (мин.) *</label>
            <input
              id="time"
              type="number"
              min="1"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              placeholder="30"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="difficulty">Сложность</label>
            <select
              id="difficulty"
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
                  updateList(
                    ingredients,
                    setIngredients,
                    index,
                    event.target.value
                  )
                }
                placeholder="Например, Мука — 200 г"
                required
              />

              {ingredients.length > 1 && (
                <button
                  type="button"
                  className="remove-field"
                  onClick={() => removeIngredient(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="add-field"
            onClick={addIngredient}
          >
            + Добавить ингредиент
          </button>
        </div>

        <div className="form-group">
          <label>Приготовление *</label>

          {steps.map((step, index) => (
            <div className="dynamic-field" key={index}>
              <textarea
                value={step}
                onChange={(event) =>
                  updateList(steps, setSteps, index, event.target.value)
                }
                placeholder={`Шаг ${index + 1}`}
                rows="2"
                required
              />

              {steps.length > 1 && (
                <button
                  type="button"
                  className="remove-field"
                  onClick={() => removeStep(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="add-field"
            onClick={addStep}
          >
            + Добавить шаг
          </button>
        </div>

        <button type="submit" className="submit-recipe">
          Сохранить рецепт
        </button>
      </form>
    </main>
  );
}

export default AddRecipePage;

