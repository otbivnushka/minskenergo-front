import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useTopics() {
  return useQuery({ queryKey: queryKeys.topics.all, queryFn: Api.topics.getAll })
}

export function useCreateTopic() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.topics.create, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.topics.all }) })
}

export function useUpdateTopic() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: never }) => Api.topics.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.topics.all }) })
}

export function useDeleteTopic() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.topics.remove, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.topics.all }) })
}
