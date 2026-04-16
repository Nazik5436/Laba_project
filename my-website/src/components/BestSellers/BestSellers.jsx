import "./BestSellers.scss";

// Тимчасові дані (імітація бази даних)
const productsData = [
  {
    id: 1,
    title: "Напівтверді сири",
    description: "Ніжна текстура та вершковий смак. Ідеально для сніданків.",
    weight: "від 200 г",
    price: "Від 150 ₴",
    // image: "../../assets/img/Container.png",
  },
  {
    id: 2,
    title: "Витримані сири",
    description: "Екстра-клас. Насичений аромат та кристалічна структура.",
    weight: "від 150 г",
    price: "Від 280 ₴",
    // image:
    //   "https://images.unsplash.com/photo-1559564104-58e9fcf0cfd1?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Сири з цвіллю",
    description: "Пікантні блакитні та ніжні білі сири для справжніх гурманів.",
    weight: "від 150 г",
    price: "Від 220 ₴",
    // image:
    //   "https://images.unsplash.com/photo-1452967712862-0aca18b0cb2e?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Дегустаційний набір",
    description: "Мікс усіх категорій для ідеального вечора або в подарунок.",
    weight: "1.2 кг",
    price: "Від 950 ₴",
    // image:
    //   "https://images.unsplash.com/photo-1528751014936-863e6e8a3136?q=80&w=600&auto=format&fit=crop",
  },
];

function BestSellers() {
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
              {/* <img
                src={product.image} */}
                {/* // alt={product.title} */}
                {/* className="card__image"
              /> */}

              <div className="card__content">
                <h3 className="card__title">{product.title}</h3>
                <p className="card__description">{product.description}</p>

                <div className="card__meta">
                  <span className="card__weight">{product.weight}</span>
                  <span className="card__price">{product.price}</span>
                </div>

                <button className="card__btn">В кошик</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
