import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiDepartment } from '../dto/departments.dto'

export const departmentsRequests = {
  getAll() {
    return axiosInstance.get<ApiDepartment[]>(ApiRoutes.DEPARTMENTS).then((r) => r.data)
  },
}
