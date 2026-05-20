import { Link } from "react-router-dom";
import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__column">
          <Link to="/" className="footer__logo">
            Cheeses
          </Link>
          <p className="footer__description">
            Ваш преміальний вибір у світі сирів. Ми пропонуємо найкращі крафтові
            та імпортні сири для справжніх гурманів.
          </p>
        </div>

        <div className="footer__column">
          <h3 className="footer__title">Навігація</h3>
          <ul className="footer__nav">
            <li>
              <Link to="/">Головна</Link>
            </li>
            <li>
              <Link to="/catalog">Наші сири</Link>
            </li>
            <li>
              <Link to="/about">Про нас</Link>
            </li>
            <li>
              <Link to="/contact">Контакти</Link>
            </li>
          </ul>
        </div>

        <div className="footer__column">
          <h3 className="footer__title">Контакти</h3>
          <ul className="footer__contacts">
            <li>📍 вул. Сирна, 12, Київ</li>
            <li>
              📞 <a href="tel:+380000000000">+38 (000) 000-00-00</a>
            </li>
            <li>
              ✉️ <a href="mailto:hello@cheeses.ua">hello@cheeses.ua</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} Cheeses. Усі права захищені.</p>
      </div>
    </footer>
  );
}

export default Footer;
