import React, { useEffect, useState } from 'react';
import styles from './Sliding.css';
import shrek1 from '../Assets/1.png';
import shrek2 from '../Assets/2.png';
import shrek3 from '../Assets/3.png';
import shrek4 from '../Assets/4.png';
import shrek5 from '../Assets/5.png';
import shrek6 from '../Assets/6.png';
import shrek7 from '../Assets/7.png';
import shrek8 from '../Assets/8.png';
import style from  "./Sliding.css"
import { useNavigate } from "react-router-dom";
function Sliding() {
  const [tiles, setTiles] = useState([]);
  const [blankPos, setBlankPos] = useState(8);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const shrekImageMap = {
    1: shrek1,
    2: shrek2,
    3: shrek3,
    4: shrek4,
    5: shrek5,
    6: shrek6,
    7: shrek7,
    8: shrek8,
  };

  const shrekImages = [1, 2, 3, 4, 5, 6, 7, 8];

  const isSolved = (tileConfig) => {
    for (let i = 0; i < 8; i++) {
      if (tileConfig[i] !== i + 1) return false;
    }
    return tileConfig[8] === null;
  };

  const countInversions = (arr) => {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) count++;
      }
    }
    return count;
  };

  const isSolvable = (tileConfig) => {
    const inversions = countInversions(tileConfig.filter((t) => t !== null));
    const blankRow = Math.floor(tileConfig.indexOf(null) / 3);
    return (inversions + blankRow) % 2 === 1;
  };

  const generateNewGame = () => {
    let newTiles;
    do {
      newTiles = [...shrekImages, null];
      for (let i = newTiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newTiles[i], newTiles[j]] = [newTiles[j], newTiles[i]];
      }
    } while (isSolved(newTiles) || !isSolvable(newTiles));

    setTiles(newTiles);
    setBlankPos(newTiles.indexOf(null));
    setMoves(0);
    setIsWon(false);
    setHasStarted(true);
  };

  useEffect(() => {
    generateNewGame();
  }, []);

  const getAdjacentPositions = (pos) => {
    const row = Math.floor(pos / 3);
    const col = pos % 3;
    const adjacent = [];

    if (row > 0) adjacent.push(pos - 3);
    if (row < 2) adjacent.push(pos + 3);
    if (col > 0) adjacent.push(pos - 1);
    if (col < 2) adjacent.push(pos + 1);

    return adjacent;
  };

  const moveTile = (tilePos) => {
    const adjacent = getAdjacentPositions(blankPos);
    if (adjacent.includes(tilePos)) {
      const newTiles = [...tiles];
      [newTiles[blankPos], newTiles[tilePos]] = [newTiles[tilePos], newTiles[blankPos]];
      setTiles(newTiles);
      setBlankPos(tilePos);
      setMoves(moves + 1);

      if (isSolved(newTiles)) {
        setIsWon(true);
        alert('Correct!');
        const gamesWon = parseInt(localStorage.getItem('gamesWon') || 0, 10);
        localStorage.setItem('gamesWon', gamesWon + 1);
      }
    }
  };

  const handleCellClick = (i) => {
    if (!isWon && hasStarted) moveTile(i);
  };

  const handleKeyDown = (e) => {
    if (isWon || !hasStarted) return;

    const row = Math.floor(blankPos / 3);
    const col = blankPos % 3;
    let move = null;

    if (e.key === 'ArrowUp' && row < 2) move = blankPos + 3;
    if (e.key === 'ArrowDown' && row > 0) move = blankPos - 3;
    if (e.key === 'ArrowLeft' && col < 2) move = blankPos + 1;
    if (e.key === 'ArrowRight' && col > 0) move = blankPos - 1;

    if (move !== null) {
      e.preventDefault();
      moveTile(move);
    }
  };

  const handleSolve = () => {
    const solved = [...shrekImages, null];
    setTiles(solved);
    setBlankPos(8);
    setIsWon(true);

    alert('Correct!');
    const gamesWon = parseInt(localStorage.getItem('gamesWon') || 0, 10);
    localStorage.setItem('gamesWon', gamesWon + 1);
  };
   const navigate = useNavigate();

  return (
    <div>


    <div className='slidoContainer' onKeyDown={handleKeyDown} tabIndex={0}>
      <div className='grid'>
        {tiles.map((tile, index) =>
          tile === null ? (
            <div key={index} className='blankCell'></div>
          ) : (
            <div
              key={index}
              className='cell'
              onClick={() => handleCellClick(index)}
              style={{ backgroundImage: `url(${shrekImageMap[tile]})` }}
            ></div>
          )
        )}
      </div>

      <div className={styles.buttonContainer}>
        <button className={styles.solveButton} onClick={handleSolve} disabled={isWon}>
          Solve
        </button>
        <button className={styles.resetButton} onClick={generateNewGame}>
          Reset
        </button>
      </div>
    </div>
    </div>
  );
}

export default Sliding;
