import { useNavigate } from "react-router";
import CartItem from "../components/CartItems.jsx";
import CheckoutForm from "../components/CheckoutForms.jsx";
import useCart from "../hooks/useCart.js";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function CartPage() {
  const online = useOnlineStatus();
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <p className="muted">
        Your cart is empty. Pick something from a menu first.
      </p>
    );
  }

  async function handlePlaceOrder(details) {
    setError("");
    // Offline: do not wait. Firestore keeps the order on the phone, sends it later.
    if (!online) {
      placeOrders(user, cart, details).catch((err) =>
        console.error("Not sent:", err),
      );
      clearCart();
      navigate("/orders");
      return;
    }
    try {
      await placeOrders(user, cart, details); // online: wait, so errors can be shown
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem
              key={line.item.id}
              line={line}
              onChangeQty={changeQty}
              onRemove={removeFromCart}
            />
          ))}
        </ul>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>
      <CheckoutForm
        defaultName={user?.displayName ?? ""}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}

export default CartPage;
