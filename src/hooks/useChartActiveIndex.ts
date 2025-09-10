import { useCallback, useState } from 'react'

export const useChartActiveIndex = () => {
	const [activeIndex, setActiveIndex] = useState<number | null>(null)

	const getFillOpacity = useCallback(
		(index: number): number => {
			if (activeIndex === null) return 1
			return index === activeIndex ? 1 : 0.3
		},
		[activeIndex]
	)

	const handleMouseEnter = useCallback((_: unknown, index: number) => {
		setActiveIndex(index)
	}, [])

	const handleMouseLeave = useCallback(() => {
		setActiveIndex(null)
	}, [])

	return {
		activeIndex,
		getFillOpacity,
		handleMouseEnter,
		handleMouseLeave
	}
}
