import { useEffect, useState } from 'react'

import { getDateFormat } from '@/utils/getDateFormat'
import { groupedByHolder } from '@/utils/groupedByHolder'

import { shareholdersService } from '@/services/shareholders.service'
import type { Shareholder } from '@/types/shareholder'

interface UseShareholdersResult {
	data: Shareholder[]
	lastUpdate: string
	loading: boolean
	error: string | null
}

export const useShareholders = (): UseShareholdersResult => {
	const [data, setData] = useState<Shareholder[]>([])
	const [lastUpdate, setLastUpdate] = useState<string>('')
	const [loading, setLoading] = useState<boolean>(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchData = async () => {
			try {
				setLoading(true)
				const response = await shareholdersService.getShareholders()
				setData(groupedByHolder(response.data))
				setLastUpdate(getDateFormat())
			} catch (err) {
				setError('Ошибка загрузки данных')
				console.error('Loading error:', err)
			} finally {
				setLoading(false)
			}
		}
		fetchData()
	}, [])

	return { data, lastUpdate, loading, error }
}
