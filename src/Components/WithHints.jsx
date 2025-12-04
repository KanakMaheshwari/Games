import React from "react";
import { data } from "../Assets/data_hint";
import { useState, useEffect } from "react";
import "../Components/WithHints.css";
import "./Home";
import Home from "./Home";
import { useNavigate } from "react-router-dom";
export const With_hints = () => {
  let [index, setindex] = useState(0);
  let [hints, sethints] = useState(data[index]);
  let size = hints.blanks;
  let [blank, setBlank] = useState(Array(size).fill("").join(" "));
  let [input, setInput] = useState("");
  const handleChange = async (e, idx) => {
    let val = e.target.value.toUpperCase();
    setInput(val);
    setBlank(Array(size).fill("").join(" "));
    console.log(val);
    console.log(hints.blanks, val.length);
    if (val.length === hints.blanks) {
      if (val.toUpperCase() === hints.word.toUpperCase()) {
        setTimeout(() => {
          alert("Congratulations! You guessed it right.");
          let newIndex = index + 1;
          if (newIndex < data.length) {
            setBlank(Array(size).fill("").join(" "));
            setindex(newIndex);
            sethints(data[newIndex]);
            setInput("");
          } else {
            alert("You've completed all the words!");
            setindex(0);
            sethints(data[0]);
            setInput("");
            setBlank(Array(size).fill("").join(" "));
          }
        }, 400);
      } else {
        alert("Incorrect guess. Try again!");
      }
    }
  };
  const navigate = useNavigate();
  return (
    <div>
      <div className="Container">
        <h1>GUESS THE WORD..</h1>
        <h2>
          {index + 1}. {hints.hint}
        </h2>
        <input
          className="textBox"
          type="text"
          maxLength={hints.blanks}
          value={input}
          onChange={(e) => handleChange(e)}
          placeholder={blank}
        />
      </div>
    </div>
  );
};
export default With_hints;
