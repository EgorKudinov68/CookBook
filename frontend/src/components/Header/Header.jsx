import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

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

          {isLoggedIn && (
            <NavLink to="/profile">
              Мой профиль
            </NavLink>
          )}
        </nav>

        <div className="header-actions">
          <Link to="/recipes/new" className="header-add-recipe">
            + Добавить рецепт
          </Link>

          {isLoggedIn ? (
            <button
              type="button"
              className="header-logout"
              onClick={handleLogout}
            >
              Выйти
            </button>
          ) : (
            <>
              <Link to="/login" className="header-login">
                Войти
              </Link>

              <Link to="/register" className="header-register">
                Регистрация
              </Link>
            </>
          )}
        </div>

      </div>
    </header>
  );
}

export default Header;

