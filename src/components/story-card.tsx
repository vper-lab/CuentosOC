import React from 'react'

export const StoryCard: React.FC<{ title: string; onOpen?: () => void }>= ({ title, onOpen }) => {
  return (
    <div className="border p-4 rounded" onClick={onOpen}>
      <h3 className="font-semibold">{title}</h3>
    </div>
  )
}
