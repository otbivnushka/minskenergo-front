import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useGroupLessons(groupId: number) {
  return useQuery({
    queryKey: queryKeys.groups.lessons(groupId),
    queryFn: () => Api.groups.getLessons(groupId),
    enabled: Number.isFinite(groupId),
  })
}

export function useCreateLesson(groupId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: never) => Api.groups.createLesson(groupId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.lessons(groupId) }),
  })
}

export function useUpdateLesson() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: never }) => Api.groups.updateLesson(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.all }),
  })
}

export function useDeleteLesson() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: Api.groups.removeLesson,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.all }),
  })
}
