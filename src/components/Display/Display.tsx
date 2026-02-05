import styles from './Display.module.scss';

type Props = { value: string };

export default function Display({ value }: Props) {
	return (
		<div className={styles.display}>
			<div className={styles.value}>{value}</div>
		</div>
	);
}
