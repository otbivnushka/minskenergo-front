import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiCurriculum, CreateCurriculumDto } from '../dto/curriculums.dto'

export const curriculumsRequests = {
  getAll() {
    return axiosInstance.get<ApiCurriculum[]>(ApiRoutes.CURRICULUMS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiCurriculum>(ApiRoutes.CURRICULUM_BY_ID(id)).then((r) => r.data)
  },

  create(data: CreateCurriculumDto) {
    return axiosInstance.post<ApiCurriculum>(ApiRoutes.CURRICULUMS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<CreateCurriculumDto>) {
    return axiosInstance.put<ApiCurriculum>(ApiRoutes.CURRICULUM_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.CURRICULUM_BY_ID(id)).then((r) => r.data)
  },

  getTopics(id: number) {
    return axiosInstance.get<{ id: number; name: string }[]>(ApiRoutes.CURRICULUM_TOPICS(id)).then((r) => r.data)
  },
}
