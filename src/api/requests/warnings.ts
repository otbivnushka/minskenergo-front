import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiWarning } from '../dto/warnings.dto'

export const warningsRequests = {
  getAll() {
    return axiosInstance.get<ApiWarning[]>(ApiRoutes.WARNINGS).then((r) => r.data)
  },
  getById(id: number) {
    return axiosInstance.get<ApiWarning>(ApiRoutes.WARNING_BY_ID(id)).then((r) => r.data)
  },
  create(text: string) {
    return axiosInstance.post<ApiWarning>(ApiRoutes.WARNINGS, { text }).then((r) => r.data)
  },
  update(id: number, text: string) {
    return axiosInstance.put<ApiWarning>(ApiRoutes.WARNING_BY_ID(id), { text }).then((r) => r.data)
  },
  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.WARNING_BY_ID(id)).then((r) => r.data)
  },
}
