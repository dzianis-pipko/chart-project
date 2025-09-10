import { normalizePercentages } from './normalizePercentages'
import type { ShareholderRaw } from '@/types/shareholderRaw'

// группировка по holder
export const groupedByHolder = (data: ShareholderRaw[]) => {
	const grouped: Record<string, number> = {}
	data.forEach(item => {
		grouped[item.holder] = (grouped[item.holder] || 0) + parseFloat(item.share_percent)
	})
	const prepared = Object.entries(grouped).map(([holder, value], idx) => ({
		key: String(idx),
		holder,
		share_percent: value
	}))
	const normalized = normalizePercentages(prepared)
	const sorted = normalized.sort((a, b) => b.share_percent - a.share_percent)

	return sorted
}
