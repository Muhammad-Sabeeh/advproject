import { useEffect, useState } from "react";
import "./cart.css";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: ""
  });

  // Load cart from localStorage
  // Cart.jsx ke andar load cart wala useEffect update karein
useEffect(() => {
  const loadCart = () => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  };

  loadCart(); // Pehli baar load karne ke liye

  // Jab bhi storage change ho, cart refresh karo
  window.addEventListener("storage", loadCart);
  
  return () => {
    window.removeEventListener("storage", loadCart);
  };
}, []);

  // Save cart to localStorage
  // useEffect(() => {
  //   localStorage.setItem("cart", JSON.stringify(cart));
  // }, [cart]);

  const updateQuantity = (index, change) => {
    const newCart = [...cart];
    const newQty = (newCart[index].quantity || 1) + change;

    if (newQty > 0 && newQty <= 10) {
      newCart[index].quantity = newQty;
      setCart(newCart);
    }
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const submitOrder = (e) => {
    e.preventDefault();

    const order = {
      items: cart,
      customer: form,
      total
    };

    console.log("Order:", order);
    alert("Thank you for your order!");

    setCart([]);
    setShowCheckout(false);
    setForm({
      name: "",
      phone: "",
      email: "",
      address: "",
      notes: ""
    });
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        cart.map((item, index) => {
          const itemTotal = item.price * (item.quantity || 1);
          return (
            <div className="cart-item" key={index}>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>Price: ${item.price.toFixed(2)}</p>

                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(index, -1)}>-</button>
                  <span>{item.quantity || 1}</span>
                  <button onClick={() => updateQuantity(index, 1)}>+</button>
                </div>

                <p>Total: ${itemTotal.toFixed(2)}</p>
              </div>

              <button className="btn btn-danger" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          );
        })
      )}

      {/* Summary */}
      <div className="cart-summary">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Tax (10%): ${tax.toFixed(2)}</p>
        <h3>Total: ${total.toFixed(2)}</h3>

        {!showCheckout && (
          <button
            className="btn btn-primary"
            onClick={() => {
              if (cart.length === 0) {
                alert("Cart is empty!");
              } else {
                setShowCheckout(true);
              }
            }}
          >
            Proceed to Checkout
          </button>
        )}
      </div>

      {/* Checkout Form */}
      {showCheckout && (
        <form className="checkout-form" onSubmit={submitOrder}>
          <h3>Delivery Information</h3>

          <input
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Phone"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            placeholder="Address"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <textarea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />

          <div className="form-actions">
            <button type="button" onClick={() => setShowCheckout(false)}>
              Back
            </button>
            <button type="submit">Place Order</button>
          </div>
        </form>
      )}
    </div>
  );
}
