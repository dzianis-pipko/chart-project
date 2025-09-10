import type { Shareholder } from '@/types/shareholder'

export function normalizePercentages(items: Shareholder[]): Shareholder[] {
	const total = items.reduce((acc, cur) => acc + cur.share_percent, 0)
	const processed = items.map(item => ({
		...item,
		share_percent: (item.share_percent / total) * 100
	}))

	const rounded = processed.map(item => ({
		...item,
		share_percent: parseFloat(item.share_percent.toFixed(2))
	}))

	const diff = 100 - rounded.reduce((acc, cur) => acc + cur.share_percent, 0)
	if (Math.abs(diff) > 0.001) {
		rounded[rounded.length - 1].share_percent = parseFloat(
			(rounded[rounded.length - 1].share_percent + diff).toFixed(2)
		)
	}

	return rounded
}
