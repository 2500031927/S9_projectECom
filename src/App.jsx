import { useState } from "react";
import "./App.css";

import dress from "./assets/dress01.jpeg";
import bag from "./assets/bag01.jpeg";
import shoes from "./assets/shoes01.jpeg";
import watch from "./assets/watch01.jpeg";
import sunglasses from "./assets/sunglasses01.jpeg";
import perfume from "./assets/perfume01.jpeg";

const products = [
  { id: 1, name: "Floral Dress", price: 999, image: dress },
  { id: 2, name: "Cute Handbag", price: 1299, image: bag },
  { id: 3, name: "Soft Shoes", price: 1499, image: shoes },
  { id: 4, name: "Elegant Watch", price: 1999, image: watch },
  { id: 5, name: "Trendy Shades", price: 899, image: sunglasses },
  { id: 6, name: "Sweet Perfume", price: 1599, image: perfume },
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeItem = (index) => {
    const temp = [...cart];
    temp.splice(index, 1);
    setCart(temp);
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  if (!loggedIn) {
    return (
      <div className="login-bg">
        <div className="login-box">
          <h1>AsyaCart</h1>
          <p>Sky Blue • Soft • Elegant Shopping</p>
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button onClick={() => setLoggedIn(true)}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>AsyaCart</h1>
        <button onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.length})
        </button>
      </header>

      {/* PRODUCTS */}
      {!showCart && !showPayment && !orderPlaced && (
        <section className="products">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </section>
      )}

      {/* CART */}
      {showCart && !showPayment && (
        <section className="cart">
          <h2>Your Shopping Bag</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty 🧺</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>₹{item.price}</p>
                  </div>
                  <button onClick={() => removeItem(index)}>Remove</button>
                </div>
              ))}

              <h3>Total: ₹{totalAmount}</h3>

              <button
                className="checkout-btn"
                onClick={() => {
                  setShowPayment(true);
                  setShowCart(false);
                }}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </section>
      )}

      {/* PAYMENT PAGE */}
      {showPayment && !orderPlaced && (
        <section className="payment">
          <h2>Checkout 🧾</h2>

          <h3>Delivery Address</h3>
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Phone Number" />
          <input type="text" placeholder="Address" />
          <input type="text" placeholder="City" />
          <input type="text" placeholder="Pincode" />

          <h3>Order Summary</h3>
          {cart.map((item, index) => (
            <p key={index}>
              {item.name} - ₹{item.price}
            </p>
          ))}
          <h4>Total Payable: ₹{totalAmount}</h4>

          <h3>Select Payment Method</h3>

          <div className="payment-options">
            <label>
              <input
                type="radio"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>

            <label>
              <input
                type="radio"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI
            </label>

            <label>
              <input
                type="radio"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
          </div>

          {paymentMethod === "card" && (
            <>
              <input type="text" placeholder="Card Number" />
              <input type="text" placeholder="Expiry Date" />
              <input type="password" placeholder="CVV" />
            </>
          )}

          {paymentMethod === "upi" && (
            <input type="text" placeholder="Enter UPI ID" />
          )}

          <button
            className="pay-btn"
            onClick={() => {
              setOrderPlaced(true);
              setShowPayment(false);
              setCart([]);
            }}
          >
            Place Order
          </button>
        </section>
      )}

      {/* SUCCESS PAGE */}
      {orderPlaced && (
        <section className="success">
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Your items will be delivered soon 💙</p>

          <button
            onClick={() => {
              setOrderPlaced(false);
            }}
          >
            Continue Shopping
          </button>
        </section>
      )}

      <footer className="footer">
        <p>© 2026 AsyaCart</p>
      </footer>
    </div>
  );
}

export default App;
