import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.scss";

function Header() {
  // Стан для перемикання мобільного меню (відкрито/закрито)
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Функція, яка змінює стан на протилежний
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        {/* Логотип */}
        <Link to="/" className="header__logo">
          Cheeses
        </Link>

        {/* Навігація. Додаємо клас active, якщо isMenuOpen === true */}
        <nav className={`header__nav ${isMenuOpen ? "active" : ""}`}>
          <ul className="header__menu">
            {/* Додаємо onClick, щоб меню закривалося при кліку на посилання */}
            <li>
              <Link to="/" className="header__link" onClick={toggleMenu}>
                Головна
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="header__link" onClick={toggleMenu}>
                Наші сири
              </Link>
            </li>
            <li>
              <Link to="/about" className="header__link" onClick={toggleMenu}>
                Про нас
              </Link>
            </li>
            <li>
              <Link to="/contact" className="header__link" onClick={toggleMenu}>
                Контакти
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          {/* Кнопка / Кошик */}
          <Link to="/checkout" className="header__btn">
            🛒 <span className="header__btn-text">Кошик</span>
          </Link>

          {/* Бургер-кнопка (з'явиться тільки на мобілках) */}
          <button
            className={`header__burger ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
