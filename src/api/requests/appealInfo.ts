import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiAppealInfo } from '../dto/appeal-info.dto'

export const appealInfoRequests = {
  getAll() {
    return axiosInstance.get<ApiAppealInfo[]>(ApiRoutes.APPEAL_INFO).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiAppealInfo>(ApiRoutes.APPEAL_INFO_BY_ID(id)).then((r) => r.data)
  },

  update(id: number, data: { content: string }) {
    return axiosInstance.put<ApiAppealInfo>(ApiRoutes.APPEAL_INFO_BY_ID(id), data).then((r) => r.data)
  },
}
