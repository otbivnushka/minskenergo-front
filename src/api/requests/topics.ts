import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiTopic } from '../dto/topics.dto'

export const topicsRequests = {
  getAll() {
    return axiosInstance.get<ApiTopic[]>(ApiRoutes.TOPICS).then((r) => r.data)
  },

  getById(id: number) {
    return axiosInstance.get<ApiTopic>(ApiRoutes.TOPIC_BY_ID(id)).then((r) => r.data)
  },

  create(data: Partial<ApiTopic>) {
    return axiosInstance.post<ApiTopic>(ApiRoutes.TOPICS, data).then((r) => r.data)
  },

  update(id: number, data: Partial<ApiTopic>) {
    return axiosInstance.put<ApiTopic>(ApiRoutes.TOPIC_BY_ID(id), data).then((r) => r.data)
  },

  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.TOPIC_BY_ID(id)).then((r) => r.data)
  },
}
