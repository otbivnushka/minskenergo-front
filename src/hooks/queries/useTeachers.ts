import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useTeachers() {
  return useQuery({ queryKey: queryKeys.teachers.all, queryFn: Api.teachers.getAll })
}

export function useCreateTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.teachers.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.teachers.all }) })
}

export function useUpdateTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.teachers.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.teachers.all }) })
}

export function useDeleteTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.teachers.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.teachers.all }) })
}
