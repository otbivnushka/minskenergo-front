import { useMutation } from '@tanstack/react-query'
import { Api } from '../../api'

export function useCreateAppeal() {
  return useMutation({
    mutationFn: (text: string) => Api.appeals.create(text),
  })
}
