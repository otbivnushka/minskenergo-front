import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiLessonFull, CreateLessonDto } from '../dto/groups.dto'

export const lessonsRequests = {
  getAll() {
    return axiosInstance.get<ApiLessonFull[]>(ApiRoutes.LESSONS).then((r) => r.data)
  },

  create(data: CreateLessonDto) {
    return axiosInstance.post<ApiLessonFull>(ApiRoutes.LESSONS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<CreateLessonDto>) {
    return axiosInstance.put<ApiLessonFull>(ApiRoutes.LESSON_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.LESSON_BY_ID(id)).then((r) => r.data)
  },
}
