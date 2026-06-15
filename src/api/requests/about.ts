import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiAboutSection } from '../dto/about.dto'

export const aboutRequests = {
  getAll() {
    return axiosInstance.get<ApiAboutSection[]>(ApiRoutes.ABOUT).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiAboutSection>(ApiRoutes.ABOUT_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiAboutSection>) {
    return axiosInstance.post<ApiAboutSection>(ApiRoutes.ABOUT, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiAboutSection>) {
    return axiosInstance.put<ApiAboutSection>(ApiRoutes.ABOUT_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.ABOUT_BY_ID(id)).then((r) => r.data)
  },
}
