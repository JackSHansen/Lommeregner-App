import { useState } from 'react';
import Display from '../Display/Display';
import Keypad from '../Keypad/Keypad';
import styles from './Calculator.module.scss';

// Calculator-komponenten: håndterer input, operatorer og beregninger.
// Bruger useState til at holde styr på display, tidligere værdi, valgt operator og om næste input skal resette displayet.
export default function Calculator() {
	// Visningsstrengen på skærmen (fx "0", "12.5" eller "Error")
	const [display, setDisplay] = useState<string>('0');
	// Gemmer den tidligere operand når en operator er trykket (eller null hvis ingen)
	const [previous, setPrevious] = useState<number | null>(null);
	// Den valgte operator som skal udføres (+, -, ×, ÷) eller null
	const [operator, setOperator] = useState<string | null>(null);
	// Flag: når true så skal næste talinput erstatte displayet (fx efter at en operator er trykket)
	const [resetNext, setResetNext] = useState<boolean>(false);

	// Håndterer tal-input (0-9).
	// Hvis resetNext er true, starter vi en ny indtastning; ellers appendes cifret til displayet.
	const inputDigit = (digit: string) => {
		if (resetNext) {
			setDisplay(digit);
			setResetNext(false);
		} else {
			setDisplay((d) => (d === '0' ? digit : d + digit));
		}
	};

	// Håndterer decimalpunktum.
	// Sørger for kun ét punktum og resetter korrekt efter operator.
	const inputDot = () => {
		if (resetNext) {
			setDisplay('0.');
			setResetNext(false);
			return;
		}
		if (!display.includes('.')) setDisplay((d) => d + '.');
	};

	// Nulstiller hele kalkulatorens tilstand til startværdier.
	const clearAll = () => {
		setDisplay('0');
		setPrevious(null);
		setOperator(null);
		setResetNext(false);
	};

	// Udfører beregningen baseret på tidligere operand, nuværende display og valgt operator.
	// Håndterer også division med 0 ved at vise "Error".
	const performCalc = () => {
		if (operator && previous !== null) {
			const a = previous;
			const b = parseFloat(display);
			let res = 0;
			switch (operator) {
				case '+':
					res = a + b;
					break;
				case '-':
					res = a - b;
					break;
				case '×':
					res = a * b;
					break;
				case '÷':
					// Undgå exception ved division med 0 — vis "Error"
					res = b === 0 ? NaN : a / b;
					break;
			}
			const out = Number.isNaN(res) ? 'Error' : String(res);
			setDisplay(out);
			// Efter beregning rydder vi operator/previous så vi kan begynde nyt input
			setPrevious(null);
			setOperator(null);
			setResetNext(true);
		}
	};

	// Håndterer valg af operator (+, -, ×, ÷).
	// Hvis der ikke eksisterer en previous værdi gemmes nuværende display som previous.
	// Hvis der allerede er en previous og vi ikke lige netop resetter, så udføres en chained beregning.
	const handleOperator = (op: string) => {
		if (previous === null) {
			setPrevious(parseFloat(display));
			setOperator(op);
			setResetNext(true);
		} else if (!resetNext) {
			// chain calculation
			performCalc();
			setPrevious(parseFloat(display));
			setOperator(op);
		} else {
			setOperator(op);
		}
	};

	return (
		<div className={styles.calculator}>
			{/* Display-komponenten viser den aktuelle værdi/tekst */}
			<Display value={display} />
			{/* Keypad kommunikerer events tilbage til denne komponent */}
			<Keypad
				onDigit={inputDigit}
				onDot={inputDot}
				onClear={clearAll}
				onOperator={handleOperator}
				onEquals={performCalc}
			/>
		</div>
	);
}
