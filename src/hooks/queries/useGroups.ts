import { useQuery } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useGroups() {
  return useQuery({
    queryKey: queryKeys.groups.all,
    queryFn: Api.groups.getAll,
  })
}
