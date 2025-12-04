import React from 'react'
import { useNavigate } from "react-router-dom";
import './home.css'

export const Home = () => {
    const navigate = useNavigate();
  return (
      <div className="HomePage">
      <h1>Select a game</h1>
     {/* <button className="navButton" onClick={() => navigate("/")}>
        Home
      </button> */}
      <button className="navButton" onClick={() => navigate("/fill")}>
        Fill the Letters
      </button>

      <button className="navButton" onClick={() => navigate("/hints")}>
        Guess with Hints
      </button>

       <button className="navButton" onClick={() => navigate("/sliding")}>
        Sliding 
      </button>
    </div>
  )
}
export default Home
