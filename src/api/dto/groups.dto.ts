export interface ApiGroup {
  id: number
  name: string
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
