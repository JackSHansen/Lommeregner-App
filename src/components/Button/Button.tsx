import styles from './Button.module.scss';

type Props = {
	label: string;
	onClick: () => void;
	className?: string;
	variant?: 'op' | 'func' | 'eq';
};

export default function Button({ label, onClick, className, variant }: Props) {
	// Byg className manuelt uden at bruge classnames-pakken
	const classes = [
		styles.button,
		className ?? '',
		variant === 'op' ? styles.op : '',
		variant === 'func' ? styles.func : '',
		variant === 'eq' ? styles.eq : '',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<button
			className={classes}
			onClick={onClick}
			type="button"
		>
			{label}
		</button>
	);
}
