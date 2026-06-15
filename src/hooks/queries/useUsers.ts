import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useUsers() {
  return useQuery({ queryKey: queryKeys.users.all, queryFn: Api.users.getAll })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.users.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.users.all }) })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.users.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.users.all }) })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.users.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.users.all }) })
}
