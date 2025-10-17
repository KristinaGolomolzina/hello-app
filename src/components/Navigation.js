import './Navigation.css'

function Navigation({ currentPage, setCurrentPage }) {
  return (
    // nav используется для навигации
    <nav className="navigation">
      <h2>Мое приложение</h2>
      {/* <div>
        <button>Главная</button>
        <button>О нас</button>
        <button>Контакты</button>
      </div> */}

      {/* <div className="menu">
        <a href="#home" className="nav-link">Главная</a>
        <a href="#about" className="nav-link">О нас</a>
        <a href="#contact" className="nav-link">Контакты</a>
      </div> */}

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