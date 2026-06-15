import { groupsRequests } from './requests/groups'
import { departmentsRequests } from './requests/departments'
import { contactsRequests } from './requests/contacts'
import { aboutRequests } from './requests/about'
import { appealsRequests } from './requests/appeals'
import { authRequests } from './requests/auth'

export const Api = {
  groups: groupsRequests,
  departments: departmentsRequests,
  contacts: contactsRequests,
  about: aboutRequests,
  appeals: appealsRequests,
  auth: authRequests,
}
