import styles from './CustomLegend.module.scss'

type LegendItem = {
	id: string
	value: string
	color: string
}

const CustomLegend: React.FC<{ items: LegendItem[] }> = ({ items }) => {
	if (!items || items.length === 0) return null
	return (
		<div className={styles.wrapper}>
			{items.map(item => (
				<div
					key={item.id}
					className={styles.wrapperItem}
				>
					<span
						className={styles.wrapperIcon}
						style={{
							background: item.color
						}}
					/>
					<p
						className={styles.wrapperText}
						style={{
							color: item.color
						}}
					>
						{item.value}
					</p>
				</div>
			))}
		</div>
	)
}

export default CustomLegend
