import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Campanha de Vacinação',
  description: 'Site oficial da campanha de vacinação'
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          <header>
            <h1>Campanha de Vacinação</h1>
            <nav>
              <Link href="/">Início</Link>
              <Link href="/sobre">Sobre</Link>
              <Link href="/agendamento">Agendamento</Link>
              <Link href="/contato">Contato</Link>
            </nav>
          </header>
          {children}
          <footer>
            © {new Date().getFullYear()} Campanha de Vacinação
          </footer>
        </div>
      </body>
    </html>
  )
}
