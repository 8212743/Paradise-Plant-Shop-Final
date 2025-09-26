import Header from "./Header";
import background from "./assets/background.jpg";

// import your plant images
import monstera from "./assets/plants/monstera.jpg";
import lavender from "./assets/plants/lavender.jpg";
import peacelily from "./assets/plants/peacelily.jpg";
import cactus from "./assets/plants/cactus.jpg";
import aloevera from "./assets/plants/aloevera.jpg";
import rose from "./assets/plants/rose.jpg";

function ProductsPage({ addToCart, cart }) {
  const categories = {
    "Indoor Plants": [
      { id: 1, name: "Monstera", price: 20, image: monstera },
      { id: 2, name: "Peace Lily", price: 18, image: peacelily },
    ],
    Succulents: [
      { id: 3, name: "Cactus", price: 15, image: cactus },
      { id: 4, name: "Aloe Vera", price: 12, image: aloevera },
    ],
    "Outdoor Plants": [
      { id: 5, name: "Rose", price: 25, image: rose },
      { id: 6, name: "Lavender", price: 22, image: lavender },
    ],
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
        overflowX: "hidden", // ✅ stops horizontal scroll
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

      {/* Products by category */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "20px",
          maxWidth: "900px",
          margin: "0 auto", // ✅ centers the content
        }}
      >
        {Object.keys(categories).map((category) => (
          <div key={category} style={{ marginBottom: "40px" }}>
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
              {category}
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)", // ✅ 2 columns per row
                gap: "30px",
                justifyContent: "center",
              }}
            >
              {categories[category].map((plant) => (
                <div
                  key={plant.id}
                  style={{
                    backgroundColor: "rgba(0,0,0,0.6)",
                    padding: "15px",
                    borderRadius: "10px",
                    textAlign: "center",
                    maxWidth: "240px", // ✅ keep card compact
                    margin: "0 auto",
                  }}
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    style={{
                      width: "200px",
                      height: "200px", // ✅ perfect square image
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button
                    onClick={() => addToCart(plant)}
                    disabled={cart.some((item) => item.id === plant.id)} // ✅ disable if in cart
                    style={{
                      marginTop: "10px",
                      padding: "8px 16px",
                      backgroundColor: cart.some(
                        (item) => item.id === plant.id
                      )
                        ? "#6b7280" // gray if disabled
                        : "#10b981",
                      border: "none",
                      borderRadius: "6px",
                      cursor: cart.some((item) => item.id === plant.id)
                        ? "not-allowed"
                        : "pointer",
                      color: "white",
                      transition: "background 0.2s ease-in-out",
                    }}
                    onMouseOver={(e) => {
                      if (!cart.some((item) => item.id === plant.id)) {
                        e.target.style.backgroundColor = "#059669";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!cart.some((item) => item.id === plant.id)) {
                        e.target.style.backgroundColor = "#10b981";
                      }
                    }}
                  >
                    {cart.some((item) => item.id === plant.id)
                      ? "Added to cart"
                      : "Add to Cart"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
