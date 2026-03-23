import styles from './styles.module.css';

const ReactionTable = ({ reactionTime }) => {
  return <div className={styles.reactionTableContainer}>
    <div >
      <div className={styles.clickNumber}>
        Mouse Click Number
      </div>


      <div className={styles.tableRowContainer}>
        {reactionTime?.map((_, index) => (<span className={styles.row}>{index + 1}</span>))}
      </div>
    </div>

    <div>
      <div className={styles.reactionTime}>
        Reaction Time
      </div>

      <div className={styles.tableRowContainer}>
        {reactionTime?.map((item, index) => (<span className={styles.row}>{item}</span>))}

      </div>
    </div>
  </div >
};

export default ReactionTable;