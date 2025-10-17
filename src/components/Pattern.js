import Navigation from "./Navigation";
import './Pattern.css'

function Pattern({ children, currentPage, setCurrentPage }) {
  return (
    <div className="pattern">
      {/* Передаем состояние в Navigation */}
      <header>
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </header>
      
      {/* Основное содержимое страницы */}
      <main className="main-content">
        {children}
      </main>
      
      {/* Подвал сайта */}
      <footer className="footer">
        <p>Сайт 2025 год.</p>
      </footer>
    </div>
  );
}

export default Pattern;
