import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FESF-SUS Task Manager',
  description: 'Gerenciador de tarefas — processo seletivo FESF-SUS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
