export function Testimonials() {
  return (
    <div style={{ padding: "30px" }}>
      <h2>Customer Reviews</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <div
          style={{
            padding: "20px",
            background: "#f2f2f2",
            borderRadius: "10px",
          }}
        >
          ⭐⭐⭐⭐⭐
          <p>Excellent quality products.</p>
        </div>

        <div
          style={{
            padding: "20px",
            background: "#f2f2f2",
            borderRadius: "10px",
          }}
        >
          ⭐⭐⭐⭐⭐
          <p>Fast delivery and fresh groceries.</p>
        </div>
      </div>
    </div>
  );
}