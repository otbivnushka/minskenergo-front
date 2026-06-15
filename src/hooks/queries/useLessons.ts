import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'
import type { CreateLessonDto } from '../../api/dto/groups.dto'

export function useLessons() {
  return useQuery({ queryKey: queryKeys.lessons.all, queryFn: Api.lessons.getAll })
}

export function useCreateLesson() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateLessonDto) => Api.lessons.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessons.all }),
  })
}

export function useUpdateLesson() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateLessonDto> }) => Api.lessons.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessons.all }),
  })
}

export function useDeleteLesson() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: Api.lessons.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessons.all }),
  })
}
