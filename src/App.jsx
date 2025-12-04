import React from "react";
import "./App.css";
import logo from "./Assets/logo192.png";
import WithHints from "./Components/WithHints";
import FillIn from "./Components/FillIn";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Sliding from "./Components/Sliding";
function App() {
  return (
    <div>
      <div className="App">
        <img src={logo} className="Logo"></img>
        <header className="Dashboard">Crossword</header>
      </div>
      <BrowserRouter>
        <Home />
        <Routes>
          {" "}
          <Route path="/" element={<Home />} />
          <Route path="/fill" element={<FillIn />} />
          <Route path="/hints" element={<WithHints />} />
          <Route path="/sliding" element={<Sliding />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
