import React from 'react'

const StoryDetail: React.FC<{ title: string; content: string }>= ({ title, content }) => {
  return (
    <section className="p-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-2">{content}</div>
    </section>
  )
}

export default StoryDetail
