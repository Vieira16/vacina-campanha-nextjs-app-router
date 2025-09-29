'use client'
import { useState } from 'react'

export default function Contato() {
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus("Mensagem enviada! (simulação)")
  }

  return (
    <main>
      <section className="card">
        <h2>Fale conosco</h2>
        <form onSubmit={handleSubmit}>
          <label>Nome</label>
          <input name="nome" placeholder="Seu nome" required />
          <label>Email</label>
          <input name="email" type="email" placeholder="seu@email.com" required />
          <label>Mensagem</label>
          <textarea rows="4" name="mensagem" placeholder="Sua mensagem" required />
          <div style={{marginTop:12}}>
            <button className="cta" type="submit">Enviar</button>
          </div>
        </form>
        {status && <p style={{marginTop:12,color:'green'}}>{status}</p>}
      </section>
    </main>
  )
}
