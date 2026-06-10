import { Navbar } from "../components/Navbar";
import { Categories } from "../components/Categories";
import { Footer } from "../components/Footer";

function CategoriesPage() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Product Categories</h1>
        <Categories />
      </div>

      <Footer />
    </>
  );
}

export default CategoriesPage;