import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Contact Us</h1>

        <p>Email: grocery@gmail.com</p>
        <p>Phone: +91 000000000</p>
        <p>Address: Main Market, New Delhi</p>
      </div>

      <Footer />
    </>
  );
}

export default Contact;