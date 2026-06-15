import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useGroups() {
  return useQuery({ queryKey: queryKeys.groups.all, queryFn: Api.groups.getAll })
}

export function useCreateGroup() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.groups.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.all }) })
}

export function useUpdateGroup() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: Partial<never> }) => Api.groups.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.all }) })
}

export function useDeleteGroup() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.groups.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.groups.all }) })
}
