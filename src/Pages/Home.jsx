import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Categories } from "../components/Categories";
import { Testimonials } from "../components/Testimonials";
import { Footer } from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;