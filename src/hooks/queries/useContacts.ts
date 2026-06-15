import { useQuery } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useContacts() {
  return useQuery({
    queryKey: queryKeys.contacts.all,
    queryFn: Api.contacts.get,
  })
}
