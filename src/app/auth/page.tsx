import React from 'react'

const AuthPage = () => {
  return (
    <main className="p-8">
      <h1>Acceso y Registro</h1>
      <p>Formulario de inicio de sesión y registro (mock).</p>
      <div className="mt-4">
        <form>
          <div>
            <label>Email</label>
            <input type="email" name="email" />
          </div>
          <div>
            <label>Contraseña</label>
            <input type="password" name="password" />
          </div>
          <button type="submit" className="mt-2">Entrar</button>
        </form>
      </div>
    </main>
  )
}

export default AuthPage
