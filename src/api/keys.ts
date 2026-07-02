export const queryKeys = {
  groups: {
    all: ['groups'] as const,
    byId: (id: number) => ['groups', id] as const,
    lessons: (id: number) => ['groups', id, 'lessons'] as const,
  },
  classrooms: {
    all: ['classrooms'] as const,
  },
  topics: {
    all: ['topics'] as const,
  },
  lessonTypes: {
    all: ['lessonTypes'] as const,
  },
  departments: {
    all: ['departments'] as const,
  },
  contacts: {
    all: ['contacts'] as const,
  },
  about: {
    all: ['about'] as const,
  },
  appeals: {
    all: ['appeals'] as const,
  },
  users: {
    all: ['users'] as const,
  },
  lessons: {
    all: ['lessons'] as const,
  },
  curriculums: {
    all: ['curriculums'] as const,
  },
  images: {
    all: ['images'] as const,
  },
  slides: {
    all: ['slides'] as const,
  },
  appealInfo: {
    all: ['appeal-info'] as const,
  },
  warnings: {
    all: ['warnings'] as const,
  },
}
