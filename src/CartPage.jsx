import Header from "./Header";
import background from "./assets/background.jpg";
import { Link, useNavigate } from "react-router-dom";

function CartPage({ cart, updateQuantity, removeFromCart, setCart }) {
  const navigate = useNavigate();

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout handler
  const handleCheckout = () => {
    alert("Checkout Coming Soon! Thank you!!");
    setCart([]); // ✅ clear cart
    navigate("/"); // ✅ go back to landing page
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflowX: "hidden",
        paddingTop: "80px",
        color: "white",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      ></div>

      {/* Header */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Header cart={cart} />
      </div>

      {/* Cart Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "20px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Your Cart</h1>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div style={{ textAlign: "center" }}>
            <p>Your cart is empty.</p>
            <Link to="/products">
              <button
                style={{
                  marginTop: "20px",
                  padding: "8px 16px",
                  backgroundColor: "#10b981",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  color: "white",
                }}
              >
                ← Back to Products
              </button>
            </Link>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  padding: "15px",
                  borderRadius: "10px",
                  marginBottom: "15px",
                  maxWidth: "500px",
                  margin: "0 auto",
                }}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginRight: "15px",
                  }}
                />

                {/* Info */}
                <div style={{ flex: "1" }}>
                  <h2 style={{ margin: "0 0 8px 0", fontSize: "20px" }}>
                    {item.name}
                  </h2>
                  <p style={{ margin: "0 0 10px 0" }}>${item.price}</p>

                  {/* Quantity + Remove */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#374151",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        color: "white",
                      }}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, +1)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#374151",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        color: "white",
                      }}
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        marginLeft: "10px",
                        padding: "5px 10px",
                        backgroundColor: "#ef4444",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        color: "white",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Total, Back & Checkout */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "30px",
                maxWidth: "500px",
                margin: "0 auto",
              }}
            >
              {/* Back Button */}
              <Link to="/products">
                <button
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "#10b981",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    color: "white",
                  }}
                >
                  ← Back
                </button>
              </Link>

              {/* Total + Checkout */}
              <div style={{ textAlign: "right" }}>
                <h2>Total: ${total}</h2>
                <button
                  onClick={handleCheckout}
                  style={{
                    marginTop: "10px",
                    padding: "10px 20px",
                    backgroundColor: "#10b981",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    color: "white",
                    fontSize: "16px",
                  }}
                >
                  CHECKOUT
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;
