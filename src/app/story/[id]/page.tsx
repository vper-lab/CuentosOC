import React from 'react'

const StoryDetail = ({ params }: any) => {
  const { id } = params
  return (
    <main className="p-8">
      <h1>Detalle del cuento</h1>
      <p>ID: {id}</p>
    </main>
  )
}

export default StoryDetail
