import { CheckCircle, Shield, Clock, Users } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Clock,
    title: "Rapidez",
    description: "Chegamos em 20 a 40 minutos",
  },
  {
    icon: Shield,
    title: "Segurança",
    description: "Transporte cuidadoso do seu veículo",
  },
  {
    icon: Users,
    title: "Experiência",
    description: "Equipe treinada e profissional",
  },
]

export function About() {
  return (
    <section id="sobre" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OJuVQIMrKRbj1zld5vEWA56tJqD5wI.png"
                alt="GuguGuinchos em ação"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-6 shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">24h</p>
                  <p className="text-muted-foreground">Disponíveis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium">
                Sobre Nós
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Assistência Rápida <span className="text-primary">24 Horas</span> em Vitória
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A GuguGuinchos é referência em serviços de guincho e reboque em Vitória e toda 
                região da Grande Vitória. Com uma frota moderna e equipe especializada, garantimos 
                um atendimento rápido e seguro para o seu veículo.
              </p>
            </div>

            {/* Features */}
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              {[
                "Atendimento em toda Grande Vitória",
                "Profissionais qualificados e experientes",
                "Equipamentos modernos e seguros",
                "Preços justos e transparentes",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
