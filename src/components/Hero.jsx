export function Hero() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px",
        background: "#3b56b0",
        color: "white",
      }}
    >
      <h1>Fresh Groceries Delivered Daily</h1>

      <p>
        Buy fresh fruits, vegetables and dairy products at the best prices.
      </p>

      <button
        style={{
          padding: "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Shop Now
      </button>
    </div>
  );
}