import { groupsRequests } from './requests/groups'
import { departmentsRequests } from './requests/departments'
import { contactsRequests } from './requests/contacts'
import { aboutRequests } from './requests/about'
import { appealsRequests } from './requests/appeals'
import { authRequests } from './requests/auth'
import { classroomsRequests } from './requests/classrooms'
import { topicsRequests } from './requests/topics'
import { lessonTypesRequests } from './requests/lessonTypes'
import { usersRequests } from './requests/users'
import { lessonsRequests } from './requests/lessons'
import { curriculumsRequests } from './requests/curriculums'
import { imagesRequests } from './requests/images'
import { slidesRequests } from './requests/slides'
import { warningsRequests } from './requests/warnings'
import { appealInfoRequests } from './requests/appealInfo'
import { scheduleRequests } from './requests/schedule'

export const Api = {
  groups: groupsRequests,
  departments: departmentsRequests,
  contacts: contactsRequests,
  about: aboutRequests,
  appeals: appealsRequests,
  auth: authRequests,
  classrooms: classroomsRequests,
  topics: topicsRequests,
  lessonTypes: lessonTypesRequests,
  users: usersRequests,
  lessons: lessonsRequests,
  curriculums: curriculumsRequests,
  images: imagesRequests,
  slides: slidesRequests,
  warnings: warningsRequests,
  schedule: scheduleRequests,
  appealInfo: appealInfoRequests,
}
