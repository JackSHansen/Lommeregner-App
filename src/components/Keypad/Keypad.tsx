import Button from '../Button/Button';
import styles from './Keypad.module.scss';

type Props = {
	onDigit: (d: string) => void;
	onDot: () => void;
	onClear: () => void;
	onOperator: (op: string) => void;
	onEquals: () => void;
};

export default function Keypad({ onDigit, onDot, onClear, onOperator, onEquals }: Props) {
	return (
		<div className={styles.keypad}>
			<div className={styles.row}>
				<Button label="C" onClick={onClear} variant="func" />
				<Button label="÷" onClick={() => onOperator('÷')} variant="op" />
			</div>
			<div className={styles.row}>
				<Button label="7" onClick={() => onDigit('7')} />
				<Button label="8" onClick={() => onDigit('8')} />
				<Button label="9" onClick={() => onDigit('9')} />
				<Button label="×" onClick={() => onOperator('×')} variant="op" />
			</div>
			<div className={styles.row}>
				<Button label="4" onClick={() => onDigit('4')} />
				<Button label="5" onClick={() => onDigit('5')} />
				<Button label="6" onClick={() => onDigit('6')} />
				<Button label="-" onClick={() => onOperator('-')} variant="op" />
			</div>
			<div className={styles.row}>
				<Button label="1" onClick={() => onDigit('1')} />
				<Button label="2" onClick={() => onDigit('2')} />
				<Button label="3" onClick={() => onDigit('3')} />
				<Button label="+" onClick={() => onOperator('+')} variant="op" />
			</div>
			<div className={styles.row}>
				<Button label="0" onClick={() => onDigit('0')} className={styles.zero} />
				<Button label="." onClick={onDot} />
				<Button label="=" onClick={onEquals} variant="eq" />
			</div>
		</div>
	);
}
