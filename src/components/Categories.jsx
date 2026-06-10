export function Categories() {
  const categories = [
    "Fruits",
    "Vegetables",
    "Dairy",
    "Bakery",
    "Snacks",
    "Beverages",
    "Frozen Foods",
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h2>Categories</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {categories.map((item) => (
          <div
            key={item}
            style={{
              padding: "20px",
              background: "#f2f2f2",
              borderRadius: "10px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}