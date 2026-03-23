
// styles:
import styles from './styles.module.css';

const GameArea = ({ gameBoardRef, redBoxRef, handleRedBoxClick }) => {
  return <div className={styles.gameContainer}>
    <div className={styles.gameBoard} ref={gameBoardRef}>
      <button className={styles.redBox} ref={redBoxRef} onClick={handleRedBoxClick}></button>
    </div>
  </div>
};

export default GameArea;