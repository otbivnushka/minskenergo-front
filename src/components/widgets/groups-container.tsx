import React from 'react'
import type { Group } from '@/components/pages/'
import { GroupCard } from '@/components/shared/'

interface GroupsContainerProps {
  groups: Group[]
}

const GroupsContainer: React.FC<GroupsContainerProps> = ({ groups }) => {
  return (
    <div className="flex flex-col gap-4">
      {groups?.map((g) => (
        <GroupCard key={g.id} group={g} />
      ))}
    </div>
  )
}

export { GroupsContainer }
