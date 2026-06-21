import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiSlide, CreateSlideDto, UpdateSlideDto } from '../dto/slides.dto'

export const slidesRequests = {
  getAll() {
    return axiosInstance.get<ApiSlide[]>(ApiRoutes.SLIDES).then((r) => r.data)
  },
  getById(id: number) {
    return axiosInstance.get<ApiSlide>(ApiRoutes.SLIDE_BY_ID(id)).then((r) => r.data)
  },
  create(data: CreateSlideDto) {
    return axiosInstance.post<ApiSlide>(ApiRoutes.SLIDES, data).then((r) => r.data)
  },
  update(id: number, data: UpdateSlideDto) {
    return axiosInstance.put<ApiSlide>(ApiRoutes.SLIDE_BY_ID(id), data).then((r) => r.data)
  },
  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.SLIDE_BY_ID(id)).then((r) => r.data)
  },
}
