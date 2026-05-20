import "./Contacts.scss";

function Contacts() {
  return (
    <div className="contacts-page">
      <section className="contacts-hero">
        <div className="contacts-hero__container">
          <h1 className="contacts-hero__title">Зв'яжіться з нами</h1>
          <p className="contacts-hero__subtitle">
            Ми завжди на зв'язку та готові відповісти на всі ваші запитання
          </p>
        </div>
      </section>

      <section className="contacts-content">
        <div className="contacts-content__container">
          <div className="contacts-info">
            <h2 className="contacts-info__title">Наші координати</h2>

            <div className="info-list">
              <div className="info-item">
                <div className="info-item__icon">📍</div>
                <div className="info-item__text">
                  <strong>Адреса</strong>
                  <p>
                    56 Grande Rue
                    <br />
                    78550 Houdan
                    <br />
                    France
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-item__icon">📞</div>
                <div className="info-item__text">
                  <strong>Телефон</strong>
                  <a href="tel:0123456789">01 23 45 67 89</a>
                  <span>З вівторка по суботу: 9h - 19h30</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-item__icon">✉️</div>
                <div className="info-item__text">
                  <strong>Email</strong>
                  <a href="mailto:contact@fromage-saveurs.fr">
                    contact@fromage-saveurs.fr
                  </a>
                  <span>Відповідь протягом 24 годин</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-item__icon">🕒</div>
                <div className="info-item__text">
                  <strong>Години роботи</strong>
                  <ul className="schedule">
                    <li>
                      <span>Вівторок - Субота</span>{" "}
                      <span>9h - 13h / 15h - 19h30</span>
                    </li>
                    <li>
                      <span>Неділя</span> <span>9h - 13h</span>
                    </li>
                    <li>
                      <span>Понеділок</span>{" "}
                      <span className="closed">Закрито</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="map-section">
              <h3 className="map-section__title">Як нас знайти</h3>
              <div className="map-placeholder">
                <div className="map-placeholder__content">
                  <span className="map-icon">🗺️</span>
                  <p>
                    Карта Google Maps
                    <br />
                    56 Grande Rue, 78550 Houdan
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="map-btn"
                  >
                    Відкрити в Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contacts-form-wrapper">
            <h2 className="form-title">Надішліть нам повідомлення</h2>

            <form
              action="/api/contact.php"
              method="POST"
              className="contact-form"
            >
              <div className="form-group">
                <label>Повне ім'я *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Ваше ім'я"
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="votre@email.fr"
                />
              </div>

              <div className="form-group">
                <label>Телефон</label>
                <input type="tel" name="phone" placeholder="01 23 45 67 89" />
              </div>

              <div className="form-group">
                <label>Тема *</label>
                <select name="subject" required>
                  <option value="">Оберіть тему</option>
                  <option value="order">Питання щодо замовлення</option>
                  <option value="platter">Індивідуальне плато</option>
                  <option value="partnership">Співпраця (B2B)</option>
                  <option value="other">Інше</option>
                </select>
              </div>

              <div className="form-group">
                <label>Повідомлення *</label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="Опишіть ваш запит..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Надіслати повідомлення
              </button>

              <p className="form-disclaimer">
                Відправляючи цю форму, ви погоджуєтеся, що ваші дані будуть
                використані для обробки вашого запиту.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contacts;
