import { useState } from "react";
import "./Testimonials.scss";

const reviewsData = [
  {
    id: 1,
    rating: 5,
    text: "«Преміум набір був ідеальним для нашого вечора. Всі гості в захваті. Дякую!»",
    author: "Софія М.",
    date: "3 тижні тому",
  },
  {
    id: 2,
    rating: 5,
    text: "«Неймовірно смачні витримані сири. Відчувається справжня якість та любов до своєї справи. Буду замовляти ще.»",
    author: "Андрій К.",
    date: "1 місяць тому",
  },
  {
    id: 3,
    rating: 5,
    text: "«Дуже швидка доставка і чудове пакування. Дегустаційний набір — це топ для подарунка!»",
    author: "Олена В.",
    date: "2 дні тому",
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? reviewsData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === reviewsData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <section className="testimonials">
      <div className="testimonials__container">
        <h2 className="testimonials__title">Відгуки клієнтів</h2>

        <div className="testimonials__carousel">
          <button className="carousel-btn left" onClick={prevSlide}>
            &#10094;
          </button>

          <div className="carousel-card">
            <div className="carousel-card__stars">
              {[...Array(reviewsData[currentIndex].rating)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>

            <p className="carousel-card__text">
              {reviewsData[currentIndex].text}
            </p>

            <div className="carousel-card__author">
              <strong>{reviewsData[currentIndex].author}</strong>
              <span>{reviewsData[currentIndex].date}</span>
            </div>
          </div>

          <button className="carousel-btn right" onClick={nextSlide}>
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
