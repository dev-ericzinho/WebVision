"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

const features = [
  "Equipe especializada e certificada",
  "Metodologias ágeis de desenvolvimento",
  "Suporte contínuo e manutenção",
  "Entrega dentro do prazo",
  "Código limpo e documentado",
  "Foco em resultados mensuráveis",
]

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Sobre Nós
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Inovação e excelência em cada projeto
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A WebVisionTech nasceu da paixão por tecnologia e do desejo de ajudar empresas 
              a alcançarem seu potencial máximo no mundo digital. Com mais de 5 anos de experiência, 
              já ajudamos centenas de negócios a transformarem suas ideias em realidade.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nossa equipe multidisciplinar combina expertise técnica com visão estratégica 
              para entregar soluções que realmente fazem a diferença.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-left">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-3 rounded-xl bg-card/50 border border-border p-4"
              >
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
