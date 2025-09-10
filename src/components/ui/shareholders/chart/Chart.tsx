import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { useChartActiveIndex } from '@/hooks/useChartActiveIndex'

import CustomTooltip from '../customTooltip/CustomTooltip'

import type { Shareholder } from '@/types/shareholder'

import styles from './Chart.module.scss'

interface Props {
	data: Shareholder[]
	colors: string[]
}

const Chart = ({ data, colors }: Props) => {
	const { getFillOpacity, handleMouseEnter, handleMouseLeave } = useChartActiveIndex()

	return (
		<div className={styles.chartWrapper}>
			<ResponsiveContainer
				width='100%'
				aspect={1}
			>
				<PieChart>
					<Pie
						data={data}
						cx='50%'
						cy='50%'
						innerRadius='60%'
						outerRadius='100%'
						paddingAngle={0}
						dataKey='share_percent'
						nameKey='holder'
						onMouseLeave={handleMouseLeave}
						onMouseEnter={handleMouseEnter}
						stroke='none'
					>
						{data.map((entry, index) => (
							<Cell
								key={entry.key ?? index}
								fill={colors[index]}
								fillOpacity={getFillOpacity(index)}
								className={styles.chartCell}
							/>
						))}
					</Pie>
					<Tooltip content={<CustomTooltip />} />
				</PieChart>
			</ResponsiveContainer>
		</div>
	)
}

export default Chart
