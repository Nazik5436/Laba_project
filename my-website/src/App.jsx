import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import BestSellers from "./components/BestSellers/BestSellers.jsx";
import Features from "./components/Features/Features.jsx";
import "./App.scss";

function App() {
  return (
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
              </>
            }
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
