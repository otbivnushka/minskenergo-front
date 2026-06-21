import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Api } from '../../api'
import { queryKeys } from '../../api/keys'
import type { CreateCurriculumDto } from '../../api/dto/curriculums.dto'

export function useCurriculums() {
  return useQuery({ queryKey: queryKeys.curriculums.all, queryFn: Api.curriculums.getAll })
}

export function useCreateCurriculum() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateCurriculumDto) => Api.curriculums.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.curriculums.all }),
  })
}

export function useUpdateCurriculum() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateCurriculumDto> }) =>
      Api.curriculums.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.curriculums.all }),
  })
}

export function useDeleteCurriculum() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: Api.curriculums.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.curriculums.all }),
  })
}
