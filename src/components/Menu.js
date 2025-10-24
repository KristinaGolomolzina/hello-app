import { useState } from 'react';
import './Menu.css'
import Button from './Button';

function Menu({ currentPage, setCurrentPage }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const labs = [
        { id: 'lab1', title: 'Лаб 1: Hello World' },
        { id: 'lab2', title: 'Лаб 2: Основы React. Работа с объектами JS' }
    ];

    const openMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Функция для открытия в новой вкладке
    const openLabINNewTab = (labId) => {
        // открываем новую вкладку
        window.open('/' + labId, '_blank');

        setCurrentPage(labId);
        setIsMenuOpen(false);
    }

    // Все классы 
    const sidebarClass = isMenuOpen ? "sidebar sidebar-open" : "sidebar sidebar-closed";

    return (
        <div>
            < Button onClick={openMenu}>
                открыть
            </Button>

            <div className={sidebarClass}>
                <div className="sidebar-header">
                    <h2>Меню</h2>
                    <Button onClick={openMenu}> закрыть </Button>
                </div>

                <nav className="sidebar-nav">
                    {labs.map(lab => {
                        const itemClass = currentPage === lab.id ? "sidebar-item active" : "sidebar-item";

                        return (
                            <button
                                key={lab.id}
                                className={itemClass}
                                onClick={() => openLabINNewTab(lab.id)} >
                                <span className="sidebar-text">{lab.title}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {isMenuOpen && <div className="menu-overlay" onClick={openMenu}></div>}
        </div>
    );
}

export default Menu;