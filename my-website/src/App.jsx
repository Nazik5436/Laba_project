import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Hero from "./components/Hero/Hero.jsx";
import BestSellers from "./components/BestSellers/BestSellers.jsx";
import Features from "./components/Features/Features.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Catalog from "./pages/Catalog/Catalog.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contacts/Contacts.jsx";

import AdminPanel from "./pages/Admin/AdminPanel.jsx";

import { CartProvider } from "./context/CartContext.jsx";

import "./App.scss";

function App() {
  return (
    <CartProvider>
      <Router>
        {}
        <Header />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <BestSellers />
                  <Features />
                  <Testimonials />
                </>
              }
            />
            <Route path="/my-secret-admin-page" element={<AdminPanel />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
