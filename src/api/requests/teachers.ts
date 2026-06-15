import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiTeacher } from '../dto/teachers.dto'

export const teachersRequests = {
  getAll() {
    return axiosInstance.get<ApiTeacher[]>(ApiRoutes.TEACHERS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiTeacher>(ApiRoutes.TEACHER_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiTeacher>) {
    return axiosInstance.post<ApiTeacher>(ApiRoutes.TEACHERS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiTeacher>) {
    return axiosInstance.put<ApiTeacher>(ApiRoutes.TEACHER_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.TEACHER_BY_ID(id)).then((r) => r.data)
  },
}
