import { useQuery } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useDepartments() {
  return useQuery({
    queryKey: queryKeys.departments.all,
    queryFn: Api.departments.getAll,
  })
}
