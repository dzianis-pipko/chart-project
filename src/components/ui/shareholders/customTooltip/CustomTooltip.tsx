import type { TooltipProps } from 'recharts'

import type { Shareholder } from '@/types/shareholder'

import styles from './CustomTooltip.module.scss'

type CustomTooltipProps = TooltipProps<number, string> & {
	payload?: { payload: Shareholder }[]
}

const CustomTooltip: React.FC<CustomTooltipProps> = props => {
	if (!props.active || !props.payload || !props.payload.length) return null

	const { holder, share_percent } = props.payload[0].payload

	return (
		<div className={styles.tooltip}>
			<div className={styles.tooltipInner}>
				<span className={styles.tooltipTitle}>{holder}</span>
				<span className={styles.tooltipValue}>{share_percent.toFixed(2)} %</span>
			</div>
			<div className={styles.tooltipArrow} />
		</div>
	)
}

export default CustomTooltip
