import { Link } from "react-router-dom";
import background from "./assets/background.jpg"; // adjust path if needed

function LandingPage() {
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100vw",
        overflowX: "hidden",
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      {/* Dark overlay for readability */}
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

      {/* Main content split into two columns */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "row",
          gap: "50px",
          maxWidth: "1000px",
          padding: "20px",
        }}
      >
        {/* Left side (no blur) */}
        <div style={{ flex: 1, textAlign: "left" }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
            Welcome to{" "}
            <span style={{ color: "#a7f3d0" }}>Paradise Nursery</span>
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
            Find your perfect houseplants here.
          </p>
          <Link to="/products">
            <button
              style={{
                padding: "12px 24px",
                fontSize: "1rem",
                backgroundColor: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "#059669")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "#10b981")
              }
            >
              Get Started
            </button>
          </Link>
        </div>

        {/* Right side (dark frosted-glass style) */}
        <div
         style={{
         flex: 1,
         fontSize: "1.2rem",
         lineHeight: "1.8",
         backgroundColor: "rgba(0, 0, 0, 0.5)", // dark semi-transparent
         backdropFilter: "blur(10px)", // blur background
         WebkitBackdropFilter: "blur(10px)", // Safari support
         borderRadius: "12px",
         padding: "20px",
         color: "white", // keep white text
         boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
   >
      <h2 style={{ marginBottom: "15px" }}>
        Welcome to Paradise Nursery Plants!
      </h2>
        <p>
           Your little piece of paradise starts here. We believe that every plant
           brings life, beauty, and joy into a space. From vibrant blooms to lush
           greenery, our nursery is dedicated to growing healthy plants with love
           and care — so you can create your own garden sanctuary.
        </p>
       </div>
      </div>
    </div>
  );
}

export default LandingPage;
