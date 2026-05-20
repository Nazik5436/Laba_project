import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import "./Checkout.scss";

function Checkout() {
  const { cartItems, clearCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const parsePrice = (priceString) => {
    if (!priceString) return 0;
    const numericString = priceString.replace(/\D/g, "");
    return parseInt(numericString, 10) || 0;
  };

  const totalSum = cartItems.reduce((sum, item) => {
    return sum + parsePrice(item.price) * item.quantity;
  }, 0);

  const handlePayment = async (e) => {
    e.preventDefault(); 

    const formData = new FormData(e.target);
    const orderData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      items: cartItems, 
      totalAmount: totalSum, 
    };

    try {
      const response = await fetch(
        "http://localhost/cheese-api/save_order.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        },
      );

      const result = await response.json();

      if (result.status === "success") {
        if (typeof clearCart === "function") clearCart(); 
        e.target.reset(); 
        setIsModalOpen(false); 
        alert("Дякуємо! Замовлення успішно відправлено 🎉");
      } else {
        alert("Помилка на сервері: " + result.message);
      }
    } catch (error) {
      console.error("Помилка відправки:", error);
      alert("Не вдалося з'єднатися з сервером. Перевірте, чи запущений XAMPP.");
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-page__container">
        <h1 className="checkout-title">Ваш кошик</h1>

        {cartItems.length === 0 ? (
          <div className="checkout-empty">
            <p>Ваш кошик наразі порожній 🧀</p>
            <Link to="/catalog" className="checkout-empty__btn">
              Перейти до каталогу
            </Link>
          </div>
        ) : (
          <div className="checkout-content">
            <div className="checkout-items">
              {cartItems.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item__img"
                  />
                  <div className="cart-item__info">
                    <h3 className="cart-item__title">{item.title}</h3>
                    <p className="cart-item__price">Ціна: {item.price}</p>
                  </div>
                  <div className="cart-item__quantity">
                    Кількість: <strong>{item.quantity}</strong>
                  </div>
                  <div className="cart-item__total">
                    {parsePrice(item.price) * item.quantity} ₴
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary">
              <h2>Підсумок замовлення</h2>
              <div className="summary-row">
                <span>Разом до сплати:</span>
                <span className="summary-total">{totalSum} ₴</span>
              </div>

              <button
                className="checkout-submit-btn"
                onClick={() => setIsModalOpen(true)}
              >
                Оформити замовлення
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Модалка */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
            >
              ×
            </button>

            <h2 className="modal-title">Дані для доставки</h2>

            <form onSubmit={handlePayment} className="modal-form">
              <input type="text" name="name" placeholder="Ваше ім'я" required />
              <input
                type="tel"
                name="phone"
                placeholder="Номер телефону"
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Адреса відділення пошти"
                required
              />

              <button type="submit" className="modal-pay-btn">
                Оплатити {totalSum} ₴
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;
