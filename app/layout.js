import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Hidra Sistemas | Soluções Tecnológicas Empresariais',
  description: 'Plataforma multi-produto de tecnologia: ERP, CRM, PDV, SaaS, Sistemas de Streaming e Automação Empresarial',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
