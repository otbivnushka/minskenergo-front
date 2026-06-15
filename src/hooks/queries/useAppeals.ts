import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useAppeals() {
  return useQuery({ queryKey: queryKeys.appeals.all, queryFn: Api.appeals.getAll })
}

export function useCreateAppeal() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: (text: string) => Api.appeals.create(text), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.appeals.all }) })
}

export function useMarkAppealRead() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.appeals.markRead, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.appeals.all }) })
}

export function useDeleteAppeal() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.appeals.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.appeals.all }) })
}
