import styles from './Envelope.module.css';
import heart from '../../assets/heart.svg';

function Envelope () {
    return (
        <div className={styles.envelope}>
            <button>
                <img src={heart} alt="" />
                <span>Tap</span>
            </button>
        </div>
    )
}
export default Envelope;