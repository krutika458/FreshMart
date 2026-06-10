import { Navbar } from "../components/Navbar";
import { ProductCard } from "../components/ProductCard";
import { Footer } from "../components/Footer";

function Products() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Our Products</h1>
        

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          

          <ProductCard
            name="Milk"
            price="$2"
            image="https://provilac.s3.amazonaws.com/productTypeImages/62779772a9d4467c4d9b91d5/webThumbnail/PHCOWMILK_BOTTLE_224x320.webp"
          />

          <ProductCard
            name="Bread"
            price="$1.5"
            image="https://www.bbassets.com/media/uploads/p/l/40026512_7-harvest-gold-bread-100-atta.jpg"
          />
          <ProductCard
            name="eggs"
            price="$1"
            image="https://media.istockphoto.com/id/104121932/photo/dozen-eggs.jpg?s=612x612&w=0&k=20&c=4V9zUEtMF3CtYH0WsyjYlAXVyyyjFIk9YWel2Eul-WU="
          />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products;