import { Link } from 'react-router-dom';
import './RecipeCard.css';

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <div className="recipe-card">
      <div className="recipe-card__image-wrapper">
        <Link to={`/recipes/${recipe.id}`}>
          <img
            src={recipe.image}
            alt={recipe.title}
            className="recipe-card__image"
          />
        </Link>

        <button
          className={`recipe-card__favorite ${
            isFavorite ? 'active' : ''
          }`}
          onClick={() => onToggleFavorite(recipe.id)}
          aria-label="Добавить в избранное"
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="recipe-card__content">
        <div className="recipe-card__rating">
          ⭐ {recipe.rating}
        </div>

        <Link
          to={`/recipes/${recipe.id}`}
          className="recipe-card__title-link"
        >
          <h3>{recipe.title}</h3>
        </Link>

        <p className="recipe-card__description">
          {recipe.description}
        </p>

        <div className="recipe-card__footer">
          <span>🕒 {recipe.time} мин.</span>
          <span>
            🍴 {{
              easy: 'Лёгкая',
              medium: 'Средняя',
              hard: 'Сложная'
            }[recipe.difficulty] || recipe.difficulty}
          </span>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;

