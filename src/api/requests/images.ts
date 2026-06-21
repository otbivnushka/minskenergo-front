import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiImage } from '../dto/images.dto'

export const imagesRequests = {
  getAll() {
    return axiosInstance.get<ApiImage[]>(ApiRoutes.IMAGES).then((r) => r.data)
  },
  upload(file: File) {
    const fd = new FormData()
    fd.append('file', file)
    return axiosInstance
      .post<ApiImage>(ApiRoutes.IMAGES, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },
  remove(id: number) {
    return axiosInstance.delete(ApiRoutes.IMAGE_BY_ID(id)).then((r) => r.data)
  },
}
