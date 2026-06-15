import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiAboutSection } from '../dto/about.dto'

export const aboutRequests = {
  getAll() {
    return axiosInstance.get<ApiAboutSection[]>(ApiRoutes.ABOUT).then((r) => r.data)
  },
}
