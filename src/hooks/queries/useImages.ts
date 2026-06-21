import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'

export function useImages() {
  return useQuery({
    queryKey: queryKeys.images.all,
    queryFn: Api.images.getAll,
  })
}

export function useUploadImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => Api.images.upload(file),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.images.all }),
  })
}

export function useDeleteImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => Api.images.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.images.all }),
  })
}
