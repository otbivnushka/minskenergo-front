import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'

export const appealsRequests = {
  create(text: string) {
    return axiosInstance.post<{ id: number; created_at: string }>(ApiRoutes.APPEALS, { text }).then((r) => r.data)
  },
}
