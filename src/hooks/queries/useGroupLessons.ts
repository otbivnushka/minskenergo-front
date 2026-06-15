import { useQuery } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useGroupLessons(groupId: number) {
  return useQuery({
    queryKey: queryKeys.groups.lessons(groupId),
    queryFn: () => Api.groups.getLessons(groupId),
    enabled: Number.isFinite(groupId),
  })
}
