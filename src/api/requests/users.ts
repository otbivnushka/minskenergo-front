import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiUser } from '../dto/users.dto'

export const usersRequests = {
  getAll() {
    return axiosInstance.get<ApiUser[]>(ApiRoutes.USERS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiUser>(ApiRoutes.USER_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiUser>) {
    return axiosInstance.post<ApiUser>(ApiRoutes.USERS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiUser>) {
    return axiosInstance.put<ApiUser>(ApiRoutes.USER_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.USER_BY_ID(id)).then((r) => r.data)
  },
}
