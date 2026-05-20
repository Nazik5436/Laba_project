import "./BestSellers.scss";
import { useCart } from "../../context/CartContext.jsx";

const productsData = [
  {
    id: 1,
    title: "Напівтверді сири",
    description: "Ніжна текстура та вершковий смак. Ідеально для сніданків.",
    weight: "від 200 г",
    price: "Від 150 ₴",
    image:
      "https://images.unsplash.com/photo-1633981744930-15bb79ca2c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBib2FyZCUyMGNoYXJjdXRlcmllfGVufDF8fHx8MTc2ODg0MjYwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    title: "Витримані сири",
    description: "Екстра-клас. Насичений аромат та кристалічна структура.",
    weight: "від 150 г",
    price: "Від 280 ₴",
    image:
      "https://images.unsplash.com/photo-1736154578145-3a57d1c4c9f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBwbGF0dGVyJTIwcHJlbWl1bXxlbnwxfHx8fDE3Njg5MTg4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    title: "Сири з цвіллю",
    description: "Пікантні блакитні та ніжні білі сири для справжніх гурманів.",
    weight: "від 150 г",
    price: "Від 220 ₴",
    image:
      "https://images.unsplash.com/photo-1762698978443-95bd7aa7afae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY2hlZXNlJTIwd2hlZWx8ZW58MXx8fHwxNzY4ODIxMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    title: "Дегустаційний набір",
    description: "Мікс усіх категорій для ідеального вечора або в подарунок.",
    weight: "1.2 кг",
    price: "Від 950 ₴",
    image:
      "https://images.unsplash.com/photo-1695606452858-39038806b143?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjB2YXJpZXRpZXMlMjBzZWxlY3Rpb258ZW58MXx8fHwxNzY4OTE4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

function BestSellers() {

  const { addToCart } = useCart();
  return (
    <section className="best-sellers">
      <div className="best-sellers__container">
        <div className="best-sellers__header">
          <h2 className="best-sellers__title">Хіти продажу</h2>
          <p className="best-sellers__subtitle">
            Відкрийте для себе нашу селекцію найсмачніших сирів, складену
            експертами
          </p>
        </div>

        <div className="best-sellers__grid">
          {/* Проходимо циклом по масиву даних і малюємо картки */}
          {productsData.map((product) => (
            <div className="card" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
                className="card__image"
              />

              <div className="card__content">
                <h3 className="card__title">{product.title}</h3>
                <p className="card__description">{product.description}</p>

                <div className="card__meta">
                  <span className="card__weight">{product.weight}</span>
                  <span className="card__price">{product.price}</span>
                </div>

                <button
                  className="card__btn"
                  onClick={() => {
                    console.log("Клікнули на товар:", product); // <--- Додали перевірку
                    addToCart(product);
                  }}
                >
                  В кошик
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
