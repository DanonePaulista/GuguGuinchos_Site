import { Phone, MessageCircle, Clock } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-background to-secondary/20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full">
            <Clock className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Atendimento 24 horas</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Precisa de um <span className="text-primary">Guincho</span>? <br />
            Estamos prontos para <span className="text-secondary">ajudar!</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Não espere mais! Entre em contato agora e receba atendimento rápido e profissional.
            Chegamos em <span className="text-foreground font-semibold">20 a 40 minutos</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="https://api.whatsapp.com/send/?phone=5527995113355&text=Preciso+de+guincho+agora&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-10 py-5 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition-all hover:scale-105 shadow-lg shadow-green-600/25"
            >
              <MessageCircle className="w-7 h-7" />
              <div className="text-left">
                <span className="block font-bold text-lg">WhatsApp</span>
                <span className="block text-sm opacity-90">Resposta imediata</span>
              </div>
            </a>
            <a
              href="tel:5527995113355"
              className="flex items-center justify-center gap-3 px-10 py-5 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
            >
              <Phone className="w-7 h-7" />
              <div className="text-left">
                <span className="block font-bold text-lg">Ligar Agora</span>
                <span className="block text-sm opacity-90">(27) 99511-3355</span>
              </div>
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-muted-foreground text-sm">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              Disponível agora
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Atendimento rápido
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              Preço justo
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
