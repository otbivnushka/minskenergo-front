import { axiosInstance } from '../instance'
import { ApiRoutes } from '../constants'
import type { ApiContactInfo } from '../dto/contacts.dto'

export const contactsRequests = {
  get() {
    return axiosInstance.get<ApiContactInfo>(ApiRoutes.CONTACTS).then((r) => r.data)
  },

  update(data: Partial<ApiContactInfo>) {
    return axiosInstance.put<ApiContactInfo>(ApiRoutes.CONTACTS, data).then((r) => r.data)
  },
}
