import { useState } from "react";

export default function CartPage({
  cart,
  user,
  onUpdateQty,
  onRemove,
  onClearCart,
  onGoToLogin,
  onGoToCatalog,
}) {
  const [name, setName] = useState(
    user ? `${user.firstName} ${user.lastName}` : "",
  );
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("nova-poshta");
  const [errors, setErrors] = useState({});
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const totalSum = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function validate() {
    const newErrors = {};
    if (name.trim().length < 2)
      newErrors.name = "Введіть ім’я (мінімум 2 символи)";
    if (!/^\+?\d{10,13}$/.test(phone.trim()))
      newErrors.phone = "Введіть коректний номер (10–13 цифр)";
    if (address.trim().length < 5)
      newErrors.address = "Введіть повну адресу доставки";
    return newErrors;
  }

  function handleOrderSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onClearCart();
    setOrderConfirmed(true);
  }

  if (orderConfirmed) {
    return (
      <section className="confirm-box">
        <h1>Замовлення оформлено!</h1>
        <p>Дякуємо, {name}. Ваше замовлення прийнято в обробку.</p>
        <p>
          Спосіб доставки:{" "}
          <strong>
            {delivery === "nova-poshta" ? "Нова Пошта" : "Кур’єр"}
          </strong>
        </p>
        <button className="btn-primary" onClick={onGoToCatalog}>
          Повернутися до каталогу
        </button>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="status">
        <p>Кошик порожній.</p>
        <button className="btn-primary" onClick={onGoToCatalog}>
          Перейти до каталогу
        </button>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Кошик</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} className="cart-thumb" />
            <div className="cart-info">
              <h3>{item.title}</h3>
              <p>
                ${item.price} × {item.quantity} ={" "}
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </p>
            </div>
            <div className="cart-actions">
              <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>
                +
              </button>
              <button className="btn-danger" onClick={() => onRemove(item.id)}>
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="total-sum">Разом до сплати: ${totalSum.toFixed(2)}</h2>

      <div className="checkout-box">
        <h2>Оформлення замовлення</h2>

        {!user ? (
          <div className="auth-warning">
            <p>Щоб оформити замовлення, потрібно увійти в акаунт.</p>
            <button className="btn-primary" onClick={onGoToLogin}>
              Увійти
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={handleOrderSubmit}>
            <label>
              Ім’я та прізвище
              <input value={name} onChange={(e) => setName(e.target.value)} />
              {errors.name && (
                <span className="field-error">{errors.name}</span>
              )}
            </label>

            <label>
              Телефон
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+380991234567"
              />
              {errors.phone && (
                <span className="field-error">{errors.phone}</span>
              )}
            </label>

            <label>
              Адреса доставки
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="м. Черкаси, відділення №1"
              />
              {errors.address && (
                <span className="field-error">{errors.address}</span>
              )}
            </label>

            <label>
              Спосіб доставки
              <select
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
              >
                <option value="nova-poshta">Нова Пошта</option>
                <option value="courier">Кур’єр</option>
              </select>
            </label>

            <button type="submit" className="btn-primary">
              Підтвердити замовлення
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
