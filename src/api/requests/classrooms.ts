import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiClassroom } from '../dto/classrooms.dto'

export const classroomsRequests = {
  getAll() {
    return axiosInstance.get<ApiClassroom[]>(ApiRoutes.CLASSROOMS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiClassroom>(ApiRoutes.CLASSROOM_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiClassroom>) {
    return axiosInstance.post<ApiClassroom>(ApiRoutes.CLASSROOMS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiClassroom>) {
    return axiosInstance.put<ApiClassroom>(ApiRoutes.CLASSROOM_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.CLASSROOM_BY_ID(id)).then((r) => r.data)
  },
}
