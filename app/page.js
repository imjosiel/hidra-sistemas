'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { 
  Server, 
  Users, 
  ShoppingCart, 
  Tv, 
  Scissors, 
  Workflow, 
  Database,
  Cloud,
  Lock,
  Zap,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ArrowRight,
  Sparkles,
  Code,
  Globe
} from 'lucide-react'
import { useSession, signIn, signOut } from 'next-auth/react'
import { SessionProvider } from 'next-auth/react'

const products = [
  {
    icon: Server,
    title: 'ERP',
    description: 'Sistema completo de gestão empresarial integrado',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Users,
    title: 'CRM',
    description: 'Gestão de relacionamento com clientes avançada',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: ShoppingCart,
    title: 'PDV',
    description: 'Ponto de venda moderno e eficiente',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Tv,
    title: 'Player Platform',
    description: 'Sistema de streaming player.action',
    color: 'from-red-500 to-orange-500'
  },
  {
    icon: Scissors,
    title: 'Sistema para Barbearias',
    description: 'Solução vertical especializada',
    color: 'from-yellow-500 to-amber-500'
  },
  {
    icon: Workflow,
    title: 'Automação Empresarial',
    description: 'Processos automatizados e inteligentes',
    color: 'from-indigo-500 to-blue-500'
  },
]

const ecosystem = [
  {
    icon: Database,
    title: 'Arquitetura Multi-Produto',
    description: 'Infraestrutura escalável para múltiplas aplicações'
  },
  {
    icon: Cloud,
    title: 'API-First',
    description: 'Design orientado a APIs para máxima flexibilidade'
  },
  {
    icon: Lock,
    title: 'Multi-Tenant',
    description: 'Arquitetura preparada para SaaS em escala'
  },
  {
    icon: Zap,
    title: 'Cloud Native',
    description: 'Pronto para nuvem e alta performance'
  },
]

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-purple-900/20" />
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        <img 
          src="https://images.pexels.com/photos/17489153/pexels-photo-17489153.jpeg" 
          alt="Tech Background"
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
      </motion.div>

      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 backdrop-blur-[1px] z-0" />

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 z-10 text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm mb-6"
        >
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-blue-300">Tecnologia Enterprise de Ponta</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
        >
          Hidra Sistemas
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto"
        >
          Plataforma multi-produto de tecnologia empresarial.<br />
          <span className="text-blue-400">ERP · CRM · PDV · SaaS · Streaming · Automação</span>
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-6 text-lg group">
            Solicitar Demo
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="border-blue-500/50 text-blue-300 hover:bg-blue-500/10 px-8 py-6 text-lg">
            Conhecer Soluções
          </Button>
        </motion.div>

        {/* Floating cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Code, text: 'Multi-Tenant Architecture' },
            { icon: Zap, text: 'Alta Performance' },
            { icon: Globe, text: 'Cloud Native' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-md border border-slate-700/50 hover:border-blue-500/50 transition-all"
            >
              <item.icon className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-slate-300">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

function Products() {
  return (
    <section className="py-24 relative" id="produtos">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Nossos Produtos
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Soluções tecnológicas completas para transformação digital empresarial
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card className="h-full bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-md border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${product.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                    <product.icon className="w-full h-full text-white" />
                  </div>
                  <CardTitle className="text-2xl text-white">{product.title}</CardTitle>
                  <CardDescription className="text-slate-400">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 group/btn">
                    Saiba mais
                    <ChevronRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ecosystem() {
  return (
    <section className="py-24 relative overflow-hidden" id="ecossistema">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg" 
          alt="Infrastructure"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Ecossistema Tecnológico
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Infraestrutura robusta, escalável e preparada para o futuro
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ecosystem.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg border border-slate-700/50 hover:border-purple-500/50 transition-all"
            >
              <item.icon className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Solutions() {
  const solutions = [
    {
      title: 'Para Empresas',
      description: 'Soluções ERP e CRM integradas para gestão completa',
      image: 'https://images.unsplash.com/photo-1580982330720-bd5e0fed108b'
    },
    {
      title: 'Para Varejo',
      description: 'Sistemas PDV modernos com gestão de estoque',
      image: 'https://images.unsplash.com/photo-1545065695-64b67d551e68'
    },
    {
      title: 'Para Serviços',
      description: 'Plataformas verticais especializadas',
      image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg'
    },
    {
      title: 'Para Plataformas Digitais',
      description: 'Sistemas de streaming e conteúdo',
      image: 'https://images.unsplash.com/photo-1611472173362-3f53dbd65d80'
    },
  ]

  return (
    <section className="py-24 relative" id="solucoes">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Soluções por Segmento
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Tecnologia adaptada para cada necessidade do seu negócio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group overflow-hidden rounded-xl h-64 cursor-pointer"
            >
              <img 
                src={solution.image} 
                alt={solution.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-2">{solution.title}</h3>
                <p className="text-slate-300">{solution.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Technology() {
  return (
    <section className="py-24 relative" id="tecnologia">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Stack Tecnológico
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Desenvolvido com as tecnologias mais modernas e confiáveis
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Next.js',
              'Prisma',
              'MongoDB',
              'PostgreSQL',
              'NextAuth',
              'TypeScript',
              'Tailwind CSS',
              'API REST',
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="p-6 rounded-lg bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 hover:border-cyan-500/50 transition-all text-center"
              >
                <span className="text-lg font-semibold text-cyan-300">{tech}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-blue-900/20 to-cyan-900/20 backdrop-blur-md border border-blue-500/30"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">99.9%</div>
                <div className="text-slate-400">Uptime</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">&lt;100ms</div>
                <div className="text-slate-400">Response Time</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
                <div className="text-slate-400">Suporte</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    product: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.')
        setFormData({ name: '', email: '', company: '', message: '', product: '' })
      } else {
        toast.error('Erro ao enviar mensagem. Tente novamente.')
      }
    } catch (error) {
      toast.error('Erro ao enviar mensagem. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-24 relative" id="contato">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Vamos Conversar?
            </h2>
            <p className="text-xl text-slate-400">
              Entre em contato e descubra como podemos transformar seu negócio
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg border-slate-700/50">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-slate-300 mb-2 block">Nome *</label>
                      <Input 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-white"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300 mb-2 block">Email *</label>
                      <Input 
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-white"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-slate-300 mb-2 block">Empresa</label>
                      <Input 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-white"
                        placeholder="Nome da empresa"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300 mb-2 block">Produto de Interesse</label>
                      <Input 
                        value={formData.product}
                        onChange={(e) => setFormData({...formData, product: e.target.value})}
                        className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-white"
                        placeholder="ERP, CRM, PDV..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">Mensagem *</label>
                    <Textarea 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-white min-h-32"
                      placeholder="Conte-nos sobre seu projeto..."
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 text-lg"
                  >
                    {loading ? 'Enviando...' : 'Enviar Mensagem'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Hidra Sistemas
            </h3>
            <p className="text-slate-400">
              Tecnologia empresarial de ponta para transformação digital.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Produtos</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">ERP</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">CRM</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">PDV</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Player Platform</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Empresa</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contato@hidrasistemas.com.br
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +55 (11) 9999-9999
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                São Paulo, Brasil
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2024 Hidra Sistemas. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const { data: session } = useSession()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Hidra Sistemas
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#produtos" className="text-slate-300 hover:text-blue-400 transition-colors">Produtos</a>
          <a href="#ecossistema" className="text-slate-300 hover:text-blue-400 transition-colors">Ecossistema</a>
          <a href="#solucoes" className="text-slate-300 hover:text-blue-400 transition-colors">Soluções</a>
          <a href="#tecnologia" className="text-slate-300 hover:text-blue-400 transition-colors">Tecnologia</a>
          <a href="#contato" className="text-slate-300 hover:text-blue-400 transition-colors">Contato</a>
          
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-slate-300 text-sm">Olá, {session.user?.name}</span>
              <Button 
                onClick={() => signOut()} 
                variant="outline" 
                size="sm"
                className="border-blue-500/50 text-blue-300 hover:bg-blue-500/10"
              >
                Sair
              </Button>
            </div>
          ) : (
            <Button 
              onClick={() => {
                // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
                const redirectUrl = typeof window !== 'undefined' ? window.location.origin + '/auth/google' : ''
                signIn('google')
              }} 
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
            >
              Login
            </Button>
          )}
        </div>
      </div>
    </motion.nav>
  )
}

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <Hero />
      <Products />
      <Ecosystem />
      <Solutions />
      <Technology />
      <ContactCTA />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <SessionProvider>
      <HomePage />
    </SessionProvider>
  )
}
