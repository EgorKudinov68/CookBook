import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import './ProfilePage.css';

function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    async function loadProfile() {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Для просмотра профиля необходимо войти в аккаунт.');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/api/me');

        setUser(response.data);
        setUsername(response.data.username);
        setEmail(response.data.email);
      } catch (error) {
        console.error('Ошибка загрузки профиля:', error);

        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          setError('Срок действия авторизации истёк. Войдите снова.');
        } else {
          setError('Не удалось загрузить профиль. Проверь работу сервера.');
        }
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  function handleEdit() {
    setUsername(user.username);
    setEmail(user.email);
    setError('');
    setSuccess('');
    setEditing(true);
  }

  function handleCancel() {
    setUsername(user.username);
    setEmail(user.email);
    setError('');
    setEditing(false);
  }

  async function handleSave(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();

    if (!trimmedUsername || !trimmedEmail) {
      setError('Заполни все поля.');
      return;
    }

    try {
      setSaving(true);

      const response = await api.put('/api/me', {
        username: trimmedUsername,
        email: trimmedEmail,
      });

      setUser(response.data);
      setUsername(response.data.username);
      setEmail(response.data.email);
      setEditing(false);
      setSuccess('Данные профиля успешно обновлены!');
    } catch (error) {
      console.error('Ошибка обновления профиля:', error);

      setError(
        error.response?.data?.detail ||
        'Не удалось сохранить изменения. Попробуй ещё раз.'
      );
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  if (loading) {
    return (
      <main className="profile-page">
        <p className="profile-loading">Загружаем данные профиля...</p>
      </main>
    );
  }

  if (error && !user) {
    return (
      <main className="profile-page">
        <section className="profile-card profile-error-card">
          <h1>Мой профиль</h1>
          <p className="profile-error">{error}</p>
          <Link to="/login" className="profile-button">
            Перейти ко входу
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">
        <div className="profile-heading">
          
          <h1>Мой профиль</h1>
          <p>Управляй информацией своего аккаунта CookBook</p>
        </div>

        <section className="profile-card">
          <div className="profile-card-header">
            <div className="profile-avatar">
              {user.username.charAt(0).toUpperCase()}
            </div>

            <div className="profile-user-heading">
              <h2>{user.username}</h2>
              <p>Пользователь CookBook</p>
            </div>
          </div>

          <div className="profile-divider"></div>

          {success && (
            <p className="profile-success">{success}</p>
          )}

          {error && (
            <p className="profile-error">{error}</p>
          )}

          {editing ? (
            <form className="profile-form" onSubmit={handleSave}>
              <div className="profile-form-group">
                <label htmlFor="profile-username">
                  Имя пользователя
                </label>
                <input
                  id="profile-username"
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Введите имя"
                  maxLength={100}
                  required
                />
              </div>

              <div className="profile-form-group">
                <label htmlFor="profile-email">
                  Электронная почта
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Введите email"
                  required
                />
              </div>

              <div className="profile-actions">
                <button
                  type="submit"
                  className="profile-button profile-save-button"
                  disabled={saving}
                >
                  {saving ? 'Сохранение...' : 'Сохранить изменения'}
                </button>

                <button
                  type="button"
                  className="profile-button profile-cancel-button"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Отмена
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="profile-info">
                <div className="profile-info-item">
                  <span className="profile-info-icon">🆔</span>
                  <div>
                    <span className="profile-info-label">
                      ID пользователя
                    </span>
                    <strong>{user.id}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <span className="profile-info-icon">👤</span>
                  <div>
                    <span className="profile-info-label">
                      Имя пользователя
                    </span>
                    <strong>{user.username}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <span className="profile-info-icon">✉️</span>
                  <div>
                    <span className="profile-info-label">
                      Электронная почта
                    </span>
                    <strong>{user.email}</strong>
                  </div>
                </div>
              </div>

              <div className="profile-actions">
                <button
                  type="button"
                  className="profile-button profile-save-button"
                  onClick={handleEdit}
                >
                  ✏️ Редактировать профиль
                </button>
              </div>
            </>
          )}
        </section>

        <button
          type="button"
          className="profile-logout-button"
          onClick={handleLogout}
        >
          Выйти из аккаунта
        </button>
      </div>
    </main>
  );
}

export default ProfilePage;

