import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiGroup, ApiLesson } from '../dto/groups.dto'

export const groupsRequests = {
  getAll() {
    return axiosInstance.get<ApiGroup[]>(ApiRoutes.GROUPS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiGroup>(ApiRoutes.GROUP_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiGroup>) {
    return axiosInstance.post<ApiGroup>(ApiRoutes.GROUPS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiGroup>) {
    return axiosInstance.put<ApiGroup>(ApiRoutes.GROUP_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.GROUP_BY_ID(id)).then((r) => r.data)
  },

  getLessons(groupId: number) {
    return axiosInstance.get<ApiLesson[]>(ApiRoutes.GROUP_LESSONS(groupId)).then((r) => r.data)
  },

  createLesson(groupId: number, data: Partial<ApiLesson>) {
    return axiosInstance.post<ApiLesson>(ApiRoutes.GROUP_LESSONS(groupId), data).then((r) => r.data)
  },

  updateLesson(lessonId: number, data: Partial<ApiLesson>) {
    return axiosInstance.put<ApiLesson>(ApiRoutes.LESSON_BY_ID(lessonId), data).then((r) => r.data)
  },

  removeLesson(lessonId: number) {
    return axiosInstance.delete(ApiRoutes.LESSON_BY_ID(lessonId)).then((r) => r.data)
  },
}
