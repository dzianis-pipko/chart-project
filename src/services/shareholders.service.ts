import { BASE_URL } from '@/constants/constants'

import { axiosClassic } from '@/api/axios'

import type { ShareholderRaw } from '@/types/shareholderRaw'

class ShareholdersService {
	private _SHAREHOLDERS = BASE_URL

	getShareholders() {
		return axiosClassic.get<ShareholderRaw[]>(this._SHAREHOLDERS)
	}
}

export const shareholdersService = new ShareholdersService()
