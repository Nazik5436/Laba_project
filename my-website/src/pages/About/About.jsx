import { Link } from "react-router-dom";
import "./About.scss";

const valuesData = [
  {
    id: 1,
    icon: "🤍",
    title: "Пристрасть",
    description: "Любов до сиру та радість ділитися нашим досвідом і знаннями.",
  },
  {
    id: 2,
    icon: "🏅",
    title: "Якість",
    description:
      "Суворий та ретельний відбір виняткових сирів для нашого асортименту.",
  },
  {
    id: 3,
    icon: "🤝",
    title: "Близькість",
    description:
      "Персоналізований сервіс та експертні поради для кожного клієнта.",
  },
  {
    id: 4,
    icon: "🌱",
    title: "Тероар",
    description: "Підтримка та популяризація місцевих крафтових виробників.",
  },
];

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero__container">
          <h1 className="about-hero__title">Наша Історія</h1>
          <p className="about-hero__subtitle">
            Пристрасть до виняткових сирів та реміснича майстерність, що
            передається з покоління в покоління.
          </p>
        </div>
      </section>

      <section className="about-details">
        <div className="about-details__container">
          <div className="about-details__content">
            <h2>Cheeses, сімейна сироварня з багаторічною історією</h2>
            <p>
              Понад 20 років Cheeses зберігає сироварні традиції. Наша крафтова
              сироварня народилася з сімейної пристрасті до виняткових сирів та
              локальних продуктів.
            </p>
            <p>
              Щодня ми ретельно відбираємо найкращі сири від крафтових
              виробників та невеликих сімейних ферм. Наші погреби для дозрівання
              дозволяють нам вдосконалити ці сири та розкрити всі їхні унікальні
              смаки.
            </p>
            <p>
              <strong>Наше зобов'язання:</strong> запропонувати вам селекцію з
              понад 100 якісних сирів, з пристрастю проконсультувати вас та
              створити плато, які прикрасять ваші моменти спілкування.
            </p>
          </div>
          <div className="about-details__image">
            <img
              src="https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=800&auto=format&fit=crop"
              alt="Інтер'єр нашої сироварні"
            />
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values__container">
          <div className="about-values__header">
            <h2>Наші Цінності</h2>
            <p>Те, що керує нашою роботою щодня</p>
          </div>

          <div className="about-values__grid">
            {valuesData.map((item) => (
              <div className="value-card" key={item.id}>
                <div className="value-card__icon">{item.icon}</div>
                <h3 className="value-card__title">{item.title}</h3>
                <p className="value-card__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-expertise">
        <div className="about-expertise__container">
          <div className="about-expertise__image">
            <img
              src="https://images.unsplash.com/photo-1762698978443-95bd7aa7afae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY2hlZXNlJTIwd2hlZWx8ZW58MXx8fHwxNzY4ODIxMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Дозрівання сирів"
            />
          </div>

          <div className="about-expertise__content">
            <h2>Наша Майстерність</h2>

            <div className="expertise-item">
              <h3>Дозрівання в погребах</h3>
              <p>
                Наші погреби зі строгим контролем температури та вологості
                дозволяють сирам дозрівати в ідеальних умовах і розкривати свій
                неповторний аромат.
              </p>
            </div>

            <div className="expertise-item">
              <h3>Відбір виробників</h3>
              <p>
                Ми працюємо безпосередньо з крафтовими виробниками, які
                поділяють наші цінності щодо якості та поваги до тероару.
              </p>
            </div>

            <div className="expertise-item">
              <h3>Персоналізована консультація</h3>
              <p>
                Наші сирні експерти допоможуть вам із вибором та відкриють для
                вас сири, що ідеально підходять до ваших смаків та подій.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-cta__container">
          <h2>Завітайте до нас</h2>
          <p>
            Відчиніть двері нашої сироварні та відкрийте для себе наш
            гурманський всесвіт. Ми будемо раді вітати вас і поділитися з вами
            нашою пристрастю.
          </p>

          <div className="about-cta__buttons">
            <Link to="/contact" className="cta-btn cta-btn--white">
              Зв'язатися з нами
            </Link>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="cta-btn cta-btn--dark"
            >
              Прокласти маршрут
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
