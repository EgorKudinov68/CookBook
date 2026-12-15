import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  if (loading) {
    return (
      <main className="profile-page">
        <h1>Мой профиль</h1>
        <p>Загружаем данные пользователя...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="profile-page">
        <h1>Мой профиль</h1>
        <p>{error}</p>
        <Link to="/login">Перейти ко входу</Link>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <h1>Мой профиль</h1>

      <section className="profile-card">
        <h2>Информация об аккаунте</h2>

        <p>
          <strong>ID пользователя:</strong> {user.id}
        </p>

        <p>
          <strong>Имя:</strong> {user.username}
        </p>

        <p>
          <strong>Электронная почта:</strong> {user.email}
        </p>

        <button type="button" onClick={handleLogout}>
          Выйти из аккаунта
        </button>
      </section>
    </main>
  );
}

export default ProfilePage;
