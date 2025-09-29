import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <section className="hero card">
        <h2>Proteja quem você ama</h2>
        <p>Nossa campanha de vacinação oferece atendimento gratuito para todas as idades.</p>
        <div style={{marginTop:16}}>
          <Link href="/agendamento"><button className="cta">Agende sua vacinação</button></Link>
        </div>
      </section>

      <section className="card">
        <h3>Locais e horários</h3>
        <p>Posto Central, Unidade Norte, Unidade Sul — 8h às 17h (seg a sex).</p>
      </section>

      <section className="card">
        <h3>Quem deve vacinar-se?</h3>
        <p>Todos conforme calendário do Ministério da Saúde e grupos prioritários.</p>
      </section>
    </main>
  )
}
