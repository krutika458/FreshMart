export function ProductCard({ name, price, image }) {
  return (
    <div
      style={{
        width: "220px",
        border: "1px solid #b4c799",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <img
        src={image}
        alt={name}
        width="100%"
      />

      <h3>{name}</h3>
      <p>{price}</p>
    </div>
  );
}