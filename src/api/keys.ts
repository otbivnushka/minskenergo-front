export const queryKeys = {
  groups: {
    all: ['groups'] as const,
    lessons: (id: number) => ['groups', id, 'lessons'] as const,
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
}
