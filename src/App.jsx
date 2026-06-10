import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import CategoriesPage from "./pages/CategoriesPage";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;