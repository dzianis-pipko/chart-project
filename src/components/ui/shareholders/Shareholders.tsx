import { Alert, Spin, Table } from 'antd'
import React, { useMemo } from 'react'

import { useShareholders } from '@/hooks/useShareholders'

import { columns } from '@/utils/columns'

import { getColors } from '../../../utils/generateColorsByData'

import Chart from './chart/Chart'
import CustomLegend from './customLegend/CustomLegend'

import styles from './Shareholders.module.scss'

const Shareholders: React.FC = () => {
	const { data, lastUpdate, loading, error } = useShareholders()

	const colors = useMemo(() => getColors(data.length), [data.length])

	const legendPayload = useMemo(
		() =>
			data.map((item, idx) => ({
				id: item.key,
				type: 'square' as const,
				value: `${item.holder}`,
				color: colors[idx]
			})),
		[data, colors]
	)
	return (
		<section className={styles.wrapper}>
			<div className='container'>
				<div className={styles.card}>
					<h1 className={styles.cardTitle}>Структура акционеров</h1>
					{loading && <Spin tip='Загрузка данных...' />}
					{error && (
						<Alert
							type='error'
							message={error}
						/>
					)}
					{!loading && !error && (
						<div className={styles.cardContent}>
							<div className={styles.cardTableWrapper}>
								<Table
									className={styles.table}
									columns={columns}
									dataSource={data}
									pagination={false}
								/>
								<p className={styles.date}>
									Дата последнего обновления этой структуры: {lastUpdate}
								</p>
							</div>
							<div className={styles.separator} />
							<div className={styles.cardChartWrapper}>
								<Chart
									data={data}
									colors={colors}
								/>
								<CustomLegend items={legendPayload} />
							</div>
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
export default Shareholders
