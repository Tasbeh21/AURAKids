
import { useContext } from "react";
import { CartContext } from "../CartContext";

export default function Cart() {
  const { cart } = useContext(CartContext);

  const subtotal = cart.reduce(
    (total, product) =>
      total + product.price * (product.quantity || 1),
    0
  );

  const shipping = cart.length > 0 ? 100 : 0;

  const total = subtotal + shipping;

  return (
    <section className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-container">
        <div className="cart-items">

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((product) => (
              <div className="cart-item" key={product.id}>

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <div>
                  <h2>{product.title}</h2>

                  <p>
                    Quantity: {product.quantity || 1}
                  </p>

                  <p>${product.price}</p>

                  <p>
                    Total: $
                    {product.price * (product.quantity || 1)}
                  </p>
                </div>

              </div>
            ))
          )}

        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping}</span>
          </div>

          <hr />

          <div className="summary-row total">
            <span>Total</span>
            <span>${total}</span>
          </div>

          <button className="checkout-button">
            Proceed to Payment
          </button>
        </div>
      </div>
    </section>
  );
}
