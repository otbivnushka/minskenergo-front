import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useWarnings() {
  return useQuery({
    queryKey: queryKeys.warnings.all,
    queryFn: Api.warnings.getAll,
  })
}

export function useCreateWarning() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (text: string) => Api.warnings.create(text),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.warnings.all }),
  })
}

export function useUpdateWarning() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, text }: { id: number; text: string }) => Api.warnings.update(id, text),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.warnings.all }),
  })
}

export function useDeleteWarning() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => Api.warnings.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.warnings.all }),
  })
}
