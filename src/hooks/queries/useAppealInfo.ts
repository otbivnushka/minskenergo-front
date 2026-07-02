import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useAppealInfo() {
  return useQuery({ queryKey: queryKeys.appealInfo.all, queryFn: Api.appealInfo.getAll })
}

export function useUpdateAppealInfo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: { content: string } }) => Api.appealInfo.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.appealInfo.all }),
  })
}
