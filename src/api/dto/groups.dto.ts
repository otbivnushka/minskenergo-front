export interface ApiGroup {
  id: number
  name: string
  curriculumId?: number
  dateStart: string
  dateEnd: string
}

export interface ApiLesson {
  id: number
  date: string
  timeStart: string
  timeEnd: string
  topic: string
  lessonType: string
  teacher: string
  classroom: string
}

export interface ApiLessonFull {
  id: number
  groupId: number
  date: string
  timeStart: string
  timeEnd: string
  topicId: number
  lessonTypeId: number
  teacherId: number
  classroomId: number
  sortOrder: number
  topic: { id: number; name: string }
  lessonType: { id: number; name: string }
  teacher: { id: number; fullName: string }
  classroom: { id: number; name: string }
}

export interface CreateLessonDto {
  groupId: number
  date: string
  timeStart: string
  timeEnd: string
  topicId: number
  lessonTypeId: number
  teacherId: number
  classroomId: number
  sortOrder?: number
}
