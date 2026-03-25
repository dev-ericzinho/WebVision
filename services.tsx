"use client"

import { motion } from "framer-motion"
import { Code2, Smartphone, TrendingUp, Palette, Zap, Shield } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Sites modernos, responsivos e otimizados para performance. Do landing page ao e-commerce completo.",
  },
  {
    icon: Smartphone,
    title: "Aplicativos Mobile",
    description:
      "Apps nativos e híbridos para iOS e Android que oferecem experiências excepcionais aos usuários.",
  },
  {
    icon: TrendingUp,
    title: "Marketing Digital",
    description:
      "Estratégias de SEO, mídia paga e redes sociais para aumentar sua visibilidade e conversões.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Interfaces intuitivas e visualmente impactantes que encantam seus usuários e fortalecem sua marca.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Otimização de velocidade e performance para garantir a melhor experiência possível.",
  },
  {
    icon: Shield,
    title: "Segurança",
    description:
      "Proteção de dados e conformidade com LGPD para manter seu negócio e clientes seguros.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Nossos Serviços
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Soluções completas para sua presença digital
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Oferecemos um conjunto completo de serviços para transformar sua ideia em um produto 
            digital de sucesso.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
