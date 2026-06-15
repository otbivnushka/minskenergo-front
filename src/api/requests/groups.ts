import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiGroup, ApiLesson } from '../dto/groups.dto'

export const groupsRequests = {
  getAll() {
    return axiosInstance.get<ApiGroup[]>(ApiRoutes.GROUPS).then((r) => r.data)
  },

  getLessons(groupId: number) {
    return axiosInstance.get<ApiLesson[]>(ApiRoutes.GROUP_LESSONS(groupId)).then((r) => r.data)
  },
}
