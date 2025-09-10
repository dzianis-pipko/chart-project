import axios, { type AxiosResponse } from 'axios'
import MockAdapter from 'axios-mock-adapter'

import { API_URL, BASE_URL } from '@/constants/constants.ts'

import { mockData } from './data'
import type { ShareholderRaw } from '@/types/shareholderRaw'

export const axiosClassic = axios.create({
	baseURL: API_URL,
	headers: { 'Content-Type': 'application/json' },
	withCredentials: true
})

const mock = new MockAdapter(axiosClassic, { delayResponse: 500 })

mock.onGet(BASE_URL).reply<AxiosResponse<ShareholderRaw[]>>(() => {
	return [200, mockData.SBER]
})
