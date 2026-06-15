import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useLessonTypes() {
  return useQuery({ queryKey: queryKeys.lessonTypes.all, queryFn: Api.lessonTypes.getAll })
}

export function useCreateLessonType() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.lessonTypes.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessonTypes.all }) })
}

export function useUpdateLessonType() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.lessonTypes.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessonTypes.all }) })
}

export function useDeleteLessonType() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.lessonTypes.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.lessonTypes.all }) })
}
