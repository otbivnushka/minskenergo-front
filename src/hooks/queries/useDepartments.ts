import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useDepartments() {
  return useQuery({ queryKey: queryKeys.departments.all, queryFn: Api.departments.getAll })
}

export function useCreateDepartment() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.departments.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.departments.all }) })
}

export function useUpdateDepartment() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.departments.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.departments.all }) })
}

export function useDeleteDepartment() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.departments.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.departments.all }) })
}
