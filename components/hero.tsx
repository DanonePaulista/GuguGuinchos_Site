import { Phone, MessageCircle, Clock, MapPin, Zap } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hZkidtPzrXCjW6xYB3sqUUudcap8Zv.png"
          alt="Guincho Gugu 24H"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full">
              <Clock className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Atendimento 24 horas</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              <span className="text-foreground">Guincho Rápido em </span>
              <span className="text-primary">Vitória</span>
              <span className="text-foreground"> e Região</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Transporte seguro e assistência de emergência para seu veículo. 
              Chegamos em <span className="text-secondary font-semibold">20 a 40 minutos</span> em toda Grande Vitória.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-foreground/80">
                <Zap className="w-5 h-5 text-primary" />
                <span>Resposta Rápida</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <MapPin className="w-5 h-5 text-secondary" />
                <span>Grande Vitória</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <Clock className="w-5 h-5 text-primary" />
                <span>24/7 Disponível</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://api.whatsapp.com/send/?phone=5527995113355&text=Preciso+de+guincho+agora&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all hover:scale-105 shadow-lg shadow-green-600/25"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="font-bold text-lg">Chamar no WhatsApp</span>
              </a>
              <a
                href="tel:5527995113355"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
              >
                <Phone className="w-6 h-6" />
                <span className="font-bold text-lg">Ligar Agora</span>
              </a>
            </div>

            {/* Phone Number Display */}
            <p className="text-muted-foreground">
              Ligue agora: <span className="text-foreground font-semibold">(27) 99511-3355</span>
            </p>
          </div>

          {/* Right side - Stats Card */}
          <div className="hidden md:flex justify-center">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 space-y-6 max-w-sm">
              <h3 className="text-xl font-bold text-foreground text-center">Por que escolher a GuguGuinchos?</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">20-40 min</p>
                    <p className="text-sm text-muted-foreground">Tempo de chegada</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Grande Vitória</p>
                    <p className="text-sm text-muted-foreground">Área de cobertura</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">24 horas</p>
                    <p className="text-sm text-muted-foreground">Todos os dias</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
