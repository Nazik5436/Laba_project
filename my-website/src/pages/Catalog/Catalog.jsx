import "./Catalog.scss";
import { useCart } from "../../context/CartContext.jsx";

const plattersData = [
  {
    id: 1,
    title: "Класичне плато",
    description:
      "5 характерних витриманих сирів у супроводі сухофруктів та домашнього джему.",
    people: "4-6 осіб",
    price: "Від 1500 ₴",
    features: [
      "Камамбер із сирого молока",
      "Конте 18 місяців",
      "Свіжий козячий сир",
      "Рокфор",
      "Мімолет",
    ],
    image:
      "https://images.unsplash.com/photo-1633981744930-15bb79ca2c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBib2FyZCUyMGNoYXJjdXRlcmllfGVufDF8fHx8MTc2ODg0MjYwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    title: "Преміум плато",
    description:
      "8 виняткових сирів з крафтовими м'ясними делікатесами та свіжими фруктами.",
    people: "6-8 осіб",
    price: "Від 2800 ₴",
    features: [
      "Селекція 8 преміум сирів",
      "Крафтова шаркутерія",
      "Свіжі сезонні фрукти",
      "Домашні конфітюри",
      "Артизанальний хліб",
    ],
    image:
      "https://images.unsplash.com/photo-1736154578145-3a57d1c4c9f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBwbGF0dGVyJTIwcHJlbWl1bXxlbnwxfHx8fDE3Njg5MTg4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    title: 'Плато "Раклет"',
    description:
      "Асорті традиційних та оригінальних сирів для ідеального раклету.",
    people: "4-6 осіб",
    price: "Від 1900 ₴",
    features: [
      "Раклет де Савойя",
      "Морб'є",
      "Абонданс",
      "Гірський томм",
      "М'ясна нарізка для раклету",
    ],
    image:
      "https://images.unsplash.com/photo-1762698978443-95bd7aa7afae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY2hlZXNlJTIwd2hlZWx8ZW58MXx8fHwxNzY4ODIxMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    title: 'Плато "Святкове"',
    description:
      "Індивідуальна композиція для ваших івентів, весіль та корпоративів.",
    people: "10+ осіб",
    price: "За запитом",
    features: [
      "Індивідуальний підбір",
      "Необмежений вибір сирів",
      "Ексклюзивна подача",
      "Персональна консультація",
      "Можлива доставка",
    ],
    image:
      "https://images.unsplash.com/photo-1695606452858-39038806b143?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjB2YXJpZXRpZXMlMjBzZWxlY3Rpb258ZW58MXx8fHwxNzY4OTE4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

function Catalog() {

  const { addToCart } = useCart();
  return (
    <div className="catalog-page">
      <section className="catalog-header">
        <div className="catalog-header__container">
          <h1 className="catalog-header__title">Наші сирні плато</h1>
          <p className="catalog-header__subtitle">
            Відкрийте для себе нашу селекцію дбайливо складених плато.
            Замовлення за 24/48 годин наперед.
          </p>
        </div>
      </section>

      <section className="catalog-content">
        <div className="catalog-content__container">
          <div className="catalog-main">
            <div className="catalog-grid">
              {plattersData.map((platter) => (
                <div className="platter-card" key={platter.id}>
                  <img
                    src={platter.image}
                    alt={platter.title}
                    className="platter-card__img"
                  />
                  <div className="platter-card__body">
                    <h3 className="platter-card__title">{platter.title}</h3>
                    <p className="platter-card__desc">{platter.description}</p>

                    <div className="platter-card__meta">
                      <span>👥 {platter.people}</span>
                      <span className="platter-card__price">
                        {platter.price}
                      </span>
                    </div>

                    <ul className="platter-card__features">
                      {platter.features.map((feature, index) => (
                        <li key={index}>✓ {feature}</li>
                      ))}
                    </ul>

                    <button
                      className="platter-card__btn"
                      onClick={() => addToCart(platter)}
                    >
                      Замовити це плато
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="catalog-aside">
            <div className="order-form">
              <h3 className="order-form__title">Замовлення плато</h3>

              <form action="/api/order.php" method="POST">
                <div className="form-group">
                  <label>Повне ім'я *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Іван Іванов"
                  />
                </div>

                <div className="form-group">
                  <label>Телефон *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+38 (000) 000-00-00"
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@mail.com"
                  />
                </div>

                <div className="form-group">
                  <label>Тип плато *</label>
                  <select name="platterType" required>
                    <option value="">Оберіть плато...</option>
                    <option value="classic">Класичне плато</option>
                    <option value="premium">Преміум плато</option>
                    <option value="raclette">Плато "Раклет"</option>
                    <option value="event">Святкове (Індивідуальне)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Бажана дата *</label>
                  <input type="date" name="date" required />
                </div>

                <div className="form-group-row">
                  <div className="form-group w-50">
                    <label>К-сть осіб</label>
                    <input
                      type="number"
                      name="people"
                      min="1"
                      placeholder="Напр: 4"
                    />
                  </div>
                  <div className="form-group w-50">
                    <label>Бюджет (₴)</label>
                    <input type="text" name="budget" placeholder="Напр: 2000" />
                  </div>
                </div>

                <div className="form-group checkbox-group">
                  <input
                    type="checkbox"
                    id="charcuterie"
                    name="addCharcuterie"
                  />
                  <label htmlFor="charcuterie">Додати м'ясні делікатеси</label>
                </div>

                <div className="form-group">
                  <label>Коментар / Побажання</label>
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Особливі побажання, алергії..."
                  ></textarea>
                </div>

                <button type="submit" className="order-form__submit">
                  Відправити запит
                </button>

                <p className="order-form__note">
                  🕒 Замовлення за 24/48 годин. Ми зв'яжемося з вами для
                  підтвердження.
                </p>
              </form>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default Catalog;
