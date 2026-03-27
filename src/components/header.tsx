import Link from 'next/link'
import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="p-4 border-b">
      <nav>
        <Link href="/" className="mr-4">Inicio</Link>
        <Link href="/auth" className="mr-4">Auth</Link>
        <Link href="/my-stories">Mis cuentos</Link>
      </nav>
    </header>
  )
}

export default Header
