import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import CategoriesPage from "./Pages/CategoriesPage";
import Contact from "./Pages/Contact";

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
