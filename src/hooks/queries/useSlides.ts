import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'
import type { CreateSlideDto, UpdateSlideDto } from '../../api/dto/slides.dto'

export function useSlides() {
  return useQuery({
    queryKey: queryKeys.slides.all,
    queryFn: Api.slides.getAll,
  })
}

export function useCreateSlide() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateSlideDto) => Api.slides.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.slides.all }),
  })
}

export function useUpdateSlide() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateSlideDto }) => Api.slides.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.slides.all }),
  })
}

export function useDeleteSlide() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => Api.slides.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.slides.all }),
  })
}
