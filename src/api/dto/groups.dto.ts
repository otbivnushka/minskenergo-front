export interface ApiGroup {
  id: number
  name: string
  date_start: string
  date_end: string
}

export interface ApiLesson {
  id: number
  date: string
  time_start: string
  time_end: string
  topic: string
  lesson_type: string
  teacher: string
  classroom: string
}
