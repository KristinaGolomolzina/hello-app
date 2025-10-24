// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import Pattern from './components/Pattern';
import HomePage from './components/sections/Homelist.js';
import AboutPage from './components/sections/AboutPage.js';
import Lab1 from './components/sections/Lab1.js';
import Lab2 from './components/sections/Lab2.js';

function App() {

  // Создает состояние для отслеживания текущей страницы
  const [currentPage, setCurrentPage] = useState('home');

  // Функция для отображения текущей страницы
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'lab1':
        return <Lab1/>
      case 'lab2':
        return <Lab2/>
      default:
        return <HomePage />;
    }
  };

  return (

    <Pattern currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {/* ВЫЗЫВАЕМ функцию renderPage чтобы показать страницу */}
      {renderPage()}
    </Pattern>
  );
}

export default App;
