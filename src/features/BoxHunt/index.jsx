import { useRef, useState } from 'react';

// styles:
import styles from './styles.module.css';

// components:
import Header from './Header';
import GameArea from './GameArea';
import ReactionTable from './ReactionTable';

const BoxHunt = () => {

  // states:
  const [input, setInput] = useState(null);
  const [reactionTime, setReactionTime] = useState([]);

  // refs:
  const gameBoardRef = useRef(null);
  const redBoxRef = useRef(null);
  const startTimeRef = useRef(null);
  const timeoutRef = useRef(null);

  const handleStartClick = () => {
    if (!input || input <= 0) return;

    redBoxRef.current.style.display = 'block';
    startTimeRef.current = performance.now();

    timeoutRef.current = setTimeout(() => {
      if (redBoxRef.current) {
        redBoxRef.current.style.display = 'none';
      }
      startTimeRef.current = null;
    }, input * 1000);
  };

  const handlePauseClick = () => {
    clearTimeout(timeoutRef.current);

    if (redBoxRef.current) {
      redBoxRef.current.style.display = 'none';
    }

    startTimeRef.current = null;
  };

  const handleResetClick = () => {
    clearTimeout(timeoutRef.current);

    if (redBoxRef.current) {
      redBoxRef.current.style.display = 'none';
    }

    startTimeRef.current = null;
    setReactionTime([]);
    setInput(null);
  };

  const handleRedBoxClick = () => {
    if (!startTimeRef.current) return;

    const endTime = performance.now();
    const reaction = ((endTime - startTimeRef.current) / 1000).toFixed(3);

    clearTimeout(timeoutRef.current);

    redBoxRef.current.style.display = 'none';

    setReactionTime((prev) => [...prev, reaction]);

    startTimeRef.current = null;
  };

  console.log(reactionTime);

  return (
    <div className={styles.boxHuntContainer}>
      <h1>Box Hunt</h1>

      <Header
        input={input}
        setInput={setInput}
        handleStartClick={handleStartClick}
        handlePauseClick={handlePauseClick}
        handleResetClick={handleResetClick}
      />

      <GameArea
        gameBoardRef={gameBoardRef}
        redBoxRef={redBoxRef}
        handleRedBoxClick={handleRedBoxClick}
      />

      <ReactionTable reactionTime={reactionTime} />
    </div>
  );
};

export default BoxHunt;