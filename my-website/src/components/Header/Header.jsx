import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.scss";
import { useCart } from "../../context/CartContext.jsx";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          Cheeses
        </Link>

        <nav className={`header__nav ${isMenuOpen ? "active" : ""}`}>
          <ul className="header__menu">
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
          <Link to="/checkout" className="header__btn">
            🛒{" "}
            <span className="header__btn-text">
              Кошик {totalItems > 0 ? `(${totalItems})` : ""}
            </span>
          </Link>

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
