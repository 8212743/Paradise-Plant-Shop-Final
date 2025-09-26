import { Link } from "react-router-dom";

function Header({ cart }) {
  // ✅ Calculate total quantity in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: "15px 30px",
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        color: "white",
        zIndex: 1000,
      }}
    >
      {/* Left - Paradise Nursery */}
      <div style={{ justifySelf: "start", fontSize: "20px", fontWeight: "bold" }}>
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          Paradise Nursery
        </Link>
      </div>

      {/* Center - Products */}
      <div style={{ justifySelf: "center", fontSize: "18px", fontWeight: "bold" }}>
        PRODUCTS
      </div>

      {/* Right - Go to Cart */}
      <div
        style={{
          justifySelf: "end",
          fontSize: "16px",
          fontWeight: "bold",
          marginRight: "40px",
        }}
      >
        <Link
          to="/cart"
          style={{
            textDecoration: "none",
            color: "white",
            background: "#10b981",
            padding: "6px 14px",
            borderRadius: "6px",
          }}
        >
          Go to Cart ({totalItems})
        </Link>
      </div>
    </header>
  );
}

export default Header;
