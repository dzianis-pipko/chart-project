import { BASE_CHART_COLORS } from '@/constants/constants'

export const getColors = (count: number): string[] => {
	if (count <= BASE_CHART_COLORS.length) return BASE_CHART_COLORS.slice(0, count)
	const extra = Array.from({ length: count - BASE_CHART_COLORS.length }, (_, i) => {
		const hue = (i * 360) / (count - BASE_CHART_COLORS.length)
		return `hsl(${hue}, 60%, 55%)`
	})
	return [...BASE_CHART_COLORS, ...extra]
}
