import React from "react";
import { fillLettersPuzzles } from "../Assets/fill_letters";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export const FillIn = () => {
  const [index, setIndex] = React.useState(0);
  const [hint, setHint] = React.useState(fillLettersPuzzles[index].hint);
  const size = fillLettersPuzzles[index].word.length;
  const [input, setInput] = React.useState(fillLettersPuzzles[index].pattern);
  const [result, setResult] = useState("");
  const [existingIndex, setexistingIndex] = useState([]);
  const [score, setScore] = useState([]);
  useEffect(() => {
    const puzzle = fillLettersPuzzles[index].pattern;
    let letterIndexes = [];
    puzzle.forEach((letter, idx) => {
      if (letter != "") {
        letterIndexes.push(idx);
      }
    });
    
    setexistingIndex(letterIndexes);
    if(index>=fillLettersPuzzles.length || index==0){
    setScoreArrayToNumbers();
    }
    return () => {};
  }, [index]);

  function setScoreArrayToNumbers() {
    let scoreArray = [];
    for (let i = 0; i < fillLettersPuzzles.length; i++) {
      scoreArray.push((i + 1).toString());
    }
    setScore(scoreArray);
  }

  const handleChange = (e, idx) => {
    let val = e.target.value.toUpperCase();
    let newInput = [...input];
    newInput[idx] = val;
    setInput(newInput);
    let currentWord = newInput.join("");
    if (currentWord.length === size) {
      if (currentWord === fillLettersPuzzles[index].word) {
      
        setResult("Congratulations! You filled it correctly.");
        let currentScoreArray = [...score];
        currentScoreArray[index] = "✔️";
        setScore(currentScoreArray);
        console.log(score);
         
        let newIndex = index + 1;
        if (newIndex < fillLettersPuzzles.length) {
          setIndex(newIndex);
          setHint(fillLettersPuzzles[newIndex].hint);
          setInput(fillLettersPuzzles[newIndex].pattern);
        } else {
          setResult("You've completed all the puzzles!");
          setIndex(0);
          setHint(fillLettersPuzzles[0].hint);
          setInput(fillLettersPuzzles[0].pattern);
          setScoreArrayToNumbers();
        }
      } else {
        setResult("Incorrect");
        let currentScoreArray = [...score];
        currentScoreArray[index] = "❌";
        setScore(currentScoreArray);
        let newIndex = index + 1;
        if (newIndex < fillLettersPuzzles.length) {
          setIndex(newIndex);
          setHint(fillLettersPuzzles[newIndex].hint);
          setInput(fillLettersPuzzles[newIndex].pattern);
        } else {
          setResult("You've completed all the puzzles!");
          setIndex(0);
          setHint(fillLettersPuzzles[0].hint);
          setInput(fillLettersPuzzles[0].pattern);
        }
      }
    }

     console.log(score);
  };

  const handleKeyDown = (e, idx) => {
    var key = e.keyCode || e.charCode;

    if (existingIndex.includes(idx)) {
      e.preventDefault();
      return false;
    }
  };
      const navigate = useNavigate();
  return (
    <div className="check">
 
      <div className="Container">
        <h1>FILL IN THE LETTERS..</h1>
        <h2>
          {index + 1}. {hint}
        </h2>

        <ul>
          {input.map((char, idx) => (
            <li>
              <input
                // className="textBox"
                type="text"
                onKeyDown={(e) => handleKeyDown(e, idx)}
                maxLength={1}
                value={char}
                onChange={(e) => handleChange(e, idx)}
              />
            </li>
          ))}
        </ul>
        <div>
          <ul>
            {score.map((sk) => {
              return <li>{sk}</li>;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FillIn;
