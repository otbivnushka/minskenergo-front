import { CircleAlert } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { useWarnings } from '@/hooks/queries/useWarnings'

const WarningCard: React.FC = () => {
  const { data: warnings, isPending } = useWarnings()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!warnings || warnings.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % warnings.length), 10000)
    return () => clearInterval(id)
  }, [warnings])

  if (isPending || !warnings || !warnings.length) return null

  return (
    <div className="flex items-center gap-4 rounded-card bg-red-400 p-4 h-30 mb-4">
      <CircleAlert className="shrink-0 text-white" size={80} />
      <div className="flex flex-1 items-center text-[30px] font-semibold leading-tight text-white">
        {warnings[index].text}
      </div>
    </div>
  )
}

export { WarningCard }
