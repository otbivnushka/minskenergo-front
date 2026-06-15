import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useAboutSections() {
  return useQuery({ queryKey: queryKeys.about.all, queryFn: Api.about.getAll })
}

export function useCreateAboutSection() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.about.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.about.all }) })
}

export function useUpdateAboutSection() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.about.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.about.all }) })
}

export function useDeleteAboutSection() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.about.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.about.all }) })
}
