import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiDepartment } from '../dto/departments.dto'

export const departmentsRequests = {
  getAll() {
    return axiosInstance.get<ApiDepartment[]>(ApiRoutes.DEPARTMENTS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiDepartment>(ApiRoutes.DEPARTMENT_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiDepartment>) {
    return axiosInstance.post<ApiDepartment>(ApiRoutes.DEPARTMENTS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiDepartment>) {
    return axiosInstance.put<ApiDepartment>(ApiRoutes.DEPARTMENT_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.DEPARTMENT_BY_ID(id)).then((r) => r.data)
  },
}
