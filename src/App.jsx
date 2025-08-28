import { useState } from "react";
import "./reset.css";
import Footer from "./components/Footer/Footer";

function App() {
  const [activeFilter, setActiveFilter] = useState("");

  const filters = [
    { id: 1, name: "Glass", value: "blur(10px) brightness(1.2)" },
    { id: 2, name: "Darken", value: "brightness(60%)" },
    { id: 3, name: "Glow", value: "drop-shadow(0 0 10px white)" },
    { id: 4, name: "BW", value: "grayscale(100%)" },
    { id: 5, name: "Soft", value: "contrast(70%) saturate(120%)" },
    { id: 6, name: "Warm", value: "sepia(80%) hue-rotate(-10deg)" },
  ];

  return (
    <div className="page">
      <div className="controls">
        {filters.map((filter) => (
          <button
            className={`controls__btn ${
              activeFilter === filter.value ? "controls__btn--active" : ""
            }`}
            key={filter.id}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.name}
          </button>
        ))}
        <button className="controls__reset" onClick={() => setActiveFilter("")}>
          Reset
        </button>
      </div>
      <div className="overlay" style={{ backdropFilter: activeFilter }}>
        <p className="overlay__text">
          Select a filter to see the effect on the background
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default App;
