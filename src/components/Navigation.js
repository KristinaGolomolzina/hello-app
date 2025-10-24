import './Navigation.css'

function Navigation({ currentPage, setCurrentPage }) {
  return (
    // nav используется для навигации
    <nav className="navigation">
      <h2>Моё приложение</h2>

      <div className="menu">
        <button
          // Если текущая страница 'home', добавляем класс 'active'
          className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
          // При клике переключаем на страницу 'home'
          onClick={() => setCurrentPage('home')}
        >
          
          Главная
        </button>
        <button
          className={currentPage === 'about' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentPage('about')}
        >
          О нас
        </button>
      </div>
    </nav>
  );
}

export default Navigation;