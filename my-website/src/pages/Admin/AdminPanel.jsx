import { useState, useEffect } from "react";
import "./AdminPanel.scss";

function AdminPanel() {
  const [data, setData] = useState({ orders: [], messages: [] });

  useEffect(() => {
    fetch("http://localhost/cheese-api/admin.php")
      .then((response) => response.json())
      .then((serverData) => setData(serverData))
      .catch((error) => console.log("Помилка зв'язку з базою:", error));
  }, []);

  return (
    <div className="admin-page">
      <h1 className="admin-title">Панель управління магазином 🧀</h1>

      <div className="admin-section">
        <h2>Нові замовлення</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>№</th>
              <th>Ім'я</th>
              <th>Телефон</th>
              <th>Адреса пошти</th>
              <th>Сума</th>
            </tr>
          </thead>
          <tbody>
            {data.orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer_name}</td>
                <td>{order.customer_phone}</td>
                <td>{order.delivery_address}</td>
                <td>
                  <strong>{order.total_sum} ₴</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.orders.length === 0 && <p>Замовлень поки немає.</p>}
      </div>

      <div className="admin-section">
        <h2>Повідомлення від клієнтів</h2>
        <div className="messages-list">
          {data.messages.map((msg) => (
            <div key={msg.id} className="message-card">
              <p>
                <strong>Від кого:</strong> {msg.user_name} ({msg.email})
              </p>
              <p>
                <strong>Текст:</strong> {msg.message}
              </p>
            </div>
          ))}
          {data.messages.length === 0 && <p>Повідомлень поки немає.</p>}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
