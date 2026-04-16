import "./Features.scss";

const featuresData = [
  {
    id: 1,
    icon: "🏅", // Потім заміниш на <img src={icon1} alt="Якість" />
    title: "Найвища якість",
    description:
      "Ретельний відбір крафтових та витриманих сирів із пристрастю до своєї справи.",
  },
  {
    id: 2,
    icon: "💬", // Потім заміниш на <img src={icon2} alt="Поради" />
    title: "Експертні поради",
    description:
      "Наші сирні сомельє з радістю допоможуть вам із вибором та поділяться досвідом.",
  },
  {
    id: 3,
    icon: "📅", // Потім заміниш на <img src={icon3} alt="Події" />
    title: "Для ваших подій",
    description:
      "Індивідуальні сирні плато для ваших свят, весіль та корпоративних заходів.",
  },
];

function Features() {
  return (
    <section className="features">
      <div className="features__container">
        <h2 className="features__title">Чому обирають нас?</h2>

        <div className="features__grid">
          {featuresData.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-card__icon-wrapper">
                <span className="feature-card__icon">{feature.icon}</span>
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
