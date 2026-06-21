import type { ApiImage } from './images.dto'

export interface ApiSlide {
  id: number
  title: string
  subtitle: string
  imageId: number
  image: ApiImage
  createdAt: string
}

export interface CreateSlideDto {
  title: string
  subtitle: string
  imageId: number
}

export interface UpdateSlideDto {
  title?: string
  subtitle?: string
  imageId?: number
}
