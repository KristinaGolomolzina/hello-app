// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import Pattern from './components/Pattern';
import HomePage from './components/sections/Homelist.js';
import AboutPage from './components/sections/AboutPage.js';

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
      default:
        return <HomePage />;
    }
  };

  return (

    <Pattern currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {/* ВЫЗЫВАЕМ функцию renderPage чтобы показать страницу */}
      {renderPage()}
    </Pattern>

    // <div className="App">
    //   {/* Используем контейнер */}
    //   <Container>
    //     <h1>Hello World :)</h1>

    //     {/* Используем кнопки */}
    //     <Button onClick={() => alert('Привет!')}>
    //       Нажми меня
    //     </Button>

    //     <Button variant="second" onClick={() => console.log('Клик!')}>
    //       Вторая кнопка
    //     </Button>
    //   </Container>

    //   <Container>
    //     <h2>Hello World :)</h2>

    //     <Button variant="first" onClick={() => alert('Привет!')}>
    //       Первая кнопка
    //     </Button>

    //     <Button variant="second" onClick={() => alert('Пока!')}>
    //       Вторая кнопка
    //     </Button>
    //   </Container>
    // </div>
  );
}

export default App;
