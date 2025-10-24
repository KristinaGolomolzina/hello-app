import Navigation from "./Navigation";
import './Pattern.css'
import Menu from "./Menu.js";
import { useState } from 'react';


function Pattern({ children, currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className={"pattern ${isMenuOpen ? 'menu-open' : ''}"}>
      <header>
        {/* Передаем состояние в Navigation */}
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </header>

      {/* Боковое меню */}
      <Menu
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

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