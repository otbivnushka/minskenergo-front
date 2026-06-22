import clsx from 'clsx'
import React from 'react'

interface ContactMapCardProps {
  className?: string
  transportInfo: string
  mapImageUrl: string
}

const ContactMapCard: React.FC<ContactMapCardProps> = ({ className, transportInfo, mapImageUrl }) => {
  return (
    <div className={clsx('flex w-[35%] items-center justify-center p-8', className)}>
      <div className="flex flex-col gap-4">
        <div className="text-[20px] font-semibold text-text-body">Схема проезда</div>
        <img
          src={mapImageUrl}
          alt="map"
          className="w-full rounded-card object-cover"
        />
        <p className="whitespace-pre-line text-[20px] leading-snug text-text-body">
          {transportInfo}
        </p>
      </div>
    </div>
  )
}

export { ContactMapCard }
