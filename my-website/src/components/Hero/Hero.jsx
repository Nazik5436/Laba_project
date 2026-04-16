import { Link } from "react-router-dom";
import "./Hero.scss";

function Hero() {
  return (
    <section className="hero">
      {/* Темне накладання для покращення читабельності тексту */}
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <h1 className="hero__title">Cheeses: Мистецтво Смаку</h1>
        <p className="hero__subtitle">
          Сироварня та імпорт сирів найвищої якості — напівтверді, витримані та
          з цвіллю
        </p>

        <div className="hero__buttons">
          <Link to="/catalog" className="hero__btn hero__btn--primary">
            🛒 Замовити онлайн
          </Link>
          <a
            href="tel:+380000000000"
            className="hero__btn hero__btn--secondary"
          >
            📞 Зателефонувати
          </a>
          <Link to="/contact" className="hero__btn hero__btn--outline">
            📍 Контакти
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
