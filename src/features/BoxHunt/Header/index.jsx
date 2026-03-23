import styles from './styles.module.css';

const Header = ({
  input,
  setInput,
  handleStartClick,
  handlePauseClick,
  handleResetClick,
}) => {

  return <div className={styles.headerContainer}>
    <button className={styles.btn} onClick={handleStartClick}>START</button>
    <button className={styles.btn} onClick={handlePauseClick}>PAUSE</button>
    <button className={styles.btn} onClick={handleResetClick}>RESET</button>
    <input
      type="number"
      className={styles.inputBar}
      value={input}
      onChange={(e) => setInput(e?.target?.value)}
    />
  </div>
};

export default Header;