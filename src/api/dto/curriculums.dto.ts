import type { ApiTopic } from './topics.dto'

export interface ApiCurriculumTopic {
  curriculumId: number
  topicId: number
  topic: ApiTopic
}

export interface ApiCurriculum {
  id: number
  name: string
  createdAt: string
  topics: ApiCurriculumTopic[]
}

export interface CreateCurriculumDto {
  name: string
  topicIds?: number[]
}
