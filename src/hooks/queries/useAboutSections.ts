import { useQuery } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useAboutSections() {
  return useQuery({
    queryKey: queryKeys.about.all,
    queryFn: Api.about.getAll,
  })
}
