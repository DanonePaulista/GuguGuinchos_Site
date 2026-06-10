import Image from "next/image"
import { AlertTriangle, Truck, Car, Wrench, Clock, MapPin } from "lucide-react"

const services = [
  {
    title: "Reboque de Emergência",
    description: "Atendimento rápido para situações de emergência. Seu veículo parou na estrada? Estamos prontos para ajudar.",
    icon: AlertTriangle,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NGDjoxxxHFfFl5jgCXF5Vfr8QAXMGE.png",
  },
  {
    title: "Transporte de Veículo",
    description: "Transporte seguro e cuidadoso do seu veículo para qualquer destino na região da Grande Vitória.",
    icon: Truck,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hZkidtPzrXCjW6xYB3sqUUudcap8Zv.png",
  },
  {
    title: "Assistência a Acidente",
    description: "Suporte completo em caso de acidentes. Removemos seu veículo com segurança e agilidade.",
    icon: Car,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WOV2eRJCDWg9aAiyfqd2CLDYadpy3j.png",
  },
  {
    title: "Auxílio de Manutenção",
    description: "Levamos seu veículo até a oficina de sua preferência para manutenção preventiva ou corretiva.",
    icon: Wrench,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jWY3496AeP7e75bCJ3NYxObgHMoUOS.png",
  },
  {
    title: "Disponibilidade 24/7",
    description: "Funcionamos 24 horas por dia, 7 dias por semana. Pode contar conosco a qualquer momento.",
    icon: Clock,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-H9Dvrc2ZA5yxYzygke0E7TFsLhEYBJ.png",
  },
  {
    title: "Atendimento Local",
    description: "Conhecemos cada canto de Vitória e região. Chegamos rápido onde você precisar.",
    icon: MapPin,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QLH2y3zogbQNwnfxcex3EcnoHB4nFK.png",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Soluções Completas em Guincho
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de reboque e assistência veicular
            para atender todas as suas necessidades.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
