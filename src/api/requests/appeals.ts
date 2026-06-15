import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiAppeal } from '../dto/appeals.dto'

export const appealsRequests = {
  getAll() {
    return axiosInstance.get<ApiAppeal[]>(ApiRoutes.APPEALS).then((r) => r.data)
  },

  create(text: string) {
    return axiosInstance.post<{ id: number; created_at: string }>(ApiRoutes.APPEALS, { text }).then((r) => r.data)
  },

  markRead(id: number) {
    return axiosInstance.put(ApiRoutes.APPEAL_READ(id)).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.APPEAL_BY_ID(id)).then((r) => r.data)
  },
}
