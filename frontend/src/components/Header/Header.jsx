import { NavLink, Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="header-logo">
          <span className="logo-icon">🍳</span>
          <span>CookBook</span>
        </Link>

        <nav className="header-nav">
          <NavLink to="/" end>
            Главная
          </NavLink>

          <NavLink to="/favorites">
            Избранное
          </NavLink>

          <NavLink to="/profile">
            Мой профиль
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/recipes/new" className="header-add-recipe">
            + Добавить рецепт
          </Link>

          <Link to="/login" className="header-login">
            Войти
          </Link>

          <Link to="/register" className="header-register">
            Регистрация
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;

