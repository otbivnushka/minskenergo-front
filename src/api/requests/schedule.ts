import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'

export const scheduleRequests = {
  uploadTemplate(file: File) {
    const form = new FormData()
    form.append('file', file)
    return axiosInstance.post(ApiRoutes.SCHEDULE_TEMPLATE, form).then((r) => r.data)
  },

  async generateDocx(groupId: number) {
    const r = await axiosInstance.post<Blob>(ApiRoutes.SCHEDULE_GENERATE(groupId), undefined, {
      responseType: 'blob',
    })
    return r.data
  },
}
