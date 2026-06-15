import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useClassrooms() {
  return useQuery({ queryKey: queryKeys.classrooms.all, queryFn: Api.classrooms.getAll })
}

export function useCreateClassroom() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.classrooms.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classrooms.all }) })
}

export function useUpdateClassroom() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.classrooms.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classrooms.all }) })
}

export function useDeleteClassroom() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.classrooms.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.classrooms.all }) })
}
