import React from 'react'
import Link from 'next/link'

const Home = () => {
  return (
    <main className="min-h-screen p-8">
      <h1>Generador de Cuentos Infantiles</h1>
      <p>Una aplicación web en español para generar cuentos personalizados.</p>
      <div className="mt-4 space-x-2">
        <Link href="/auth" className="btn">Acceder / Registrar</Link>
        <Link href="/story/preview" className="btn">Ver cuento de prueba</Link>
      </div>
      <section className="mt-6">
        <h2>Formulario de ejemplo</h2>
        <p>Utilice la página de autenticación para pruebas y luego genere cuentos desde la página de inicio.</p>
      </section>
    </main>
  )
}

export default Home
