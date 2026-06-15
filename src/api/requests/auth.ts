import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiUser } from '../dto/auth.dto'

export const authRequests = {
  login(username: string, password: string) {
    return axiosInstance
      .post<{ accessToken: string; user: ApiUser }>(ApiRoutes.LOGIN, { username, password })
      .then((r) => r.data)
  },

  me() {
    return axiosInstance.get<ApiUser>(ApiRoutes.ME).then((r) => r.data)
  },
}
