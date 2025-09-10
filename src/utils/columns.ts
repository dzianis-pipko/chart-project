import type { ColumnsType } from 'antd/es/table'

import type { Shareholder } from '@/types/shareholder'

export const columns: ColumnsType<Shareholder> = [
	{
		title: 'Держатель акции',
		dataIndex: 'holder',
		key: 'holder'
	},
	{
		title: '% Доли',
		dataIndex: 'share_percent',
		key: 'share_percent',
		render: (val: number) => `${val.toFixed(2)} %`
	}
]
