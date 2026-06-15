import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiLessonType } from '../dto/lesson-types.dto'

export const lessonTypesRequests = {
  getAll() {
    return axiosInstance.get<ApiLessonType[]>(ApiRoutes.LESSON_TYPES).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiLessonType>(ApiRoutes.LESSON_TYPE_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiLessonType>) {
    return axiosInstance.post<ApiLessonType>(ApiRoutes.LESSON_TYPES, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiLessonType>) {
    return axiosInstance.put<ApiLessonType>(ApiRoutes.LESSON_TYPE_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.LESSON_TYPE_BY_ID(id)).then((r) => r.data)
  },
}
