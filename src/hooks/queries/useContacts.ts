import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useContacts() {
  return useQuery({ queryKey: queryKeys.contacts.all, queryFn: Api.contacts.get })
}

export function useUpdateContact() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: Api.contacts.update, onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.contacts.all }) })
}
