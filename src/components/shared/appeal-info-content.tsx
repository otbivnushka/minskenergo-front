import { useAppealInfo } from '@/hooks/queries/useAppealInfo'
import type { ApiAppealInfo } from '@/api/dto/appeal-info.dto'
import { LoadingSpinner, ErrorState } from '@/components/ui'

interface AppealInfoContentProps {
  infoKey: AppealInfoKey
}

export type AppealInfoKey = 'superior-org' | 'review-procedure' | 'personal-reception'

export function useAppealInfoArticle(key: AppealInfoKey) {
  const query = useAppealInfo()
  const article = query.data?.find((a: ApiAppealInfo) => a.key === key) ?? null
  return { ...query, article }
}

const AppealInfoContent: React.FC<AppealInfoContentProps> = ({ infoKey }) => {
  const { article, isPending, error, refetch } = useAppealInfoArticle(infoKey)

  if (isPending) return <LoadingSpinner />
  if (error) return <ErrorState onRetry={() => refetch()} />
  if (!article) return <div className="text-gray-500">Статья не найдена</div>

  return (
    <div className="scrollbar-kiosk flex h-full flex-col overflow-y-auto">
      <div
        dangerouslySetInnerHTML={{ __html: article.content }}
        className="rounded-card bg-[#F5F7FA] p-8 prose-content"
      />
    </div>
  )
}

export { AppealInfoContent }
