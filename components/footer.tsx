import { Phone, MessageCircle, MapPin, Clock } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer id="contato" className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary">Gugu</span>
              <span className="text-2xl font-bold text-secondary">Guinchos</span>
            </Link>
            <p className="text-muted-foreground">
              Serviço de guincho 24 horas em Vitória e toda região da Grande Vitória.
              Transporte seguro e atendimento rápido.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">Links Rápidos</h3>
            <nav className="flex flex-col gap-2">
              <Link href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">
                Serviços
              </Link>
              <Link href="#sobre" className="text-muted-foreground hover:text-primary transition-colors">
                Sobre Nós
              </Link>
              <Link href="#contato" className="text-muted-foreground hover:text-primary transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">Serviços</h3>
            <nav className="flex flex-col gap-2">
              <span className="text-muted-foreground">Reboque de Emergência</span>
              <span className="text-muted-foreground">Transporte de Veículo</span>
              <span className="text-muted-foreground">Assistência a Acidente</span>
              <span className="text-muted-foreground">Auxílio de Manutenção</span>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">Contato</h3>
            <div className="space-y-3">
              <a
                href="tel:5527995113355"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>(27) 99511-3355</span>
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=5527995113355&text=Preciso+de+guincho+agora&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-green-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Vitória - ES</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-5 h-5" />
                <span>24 horas, 7 dias</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} GuguGuinchos. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <a
              href="https://api.whatsapp.com/send/?phone=5527995113355&text=Preciso+de+guincho+agora&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-white" />
            </a>
            <a
              href="tel:5527995113355"
              className="w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center transition-colors"
              aria-label="Telefone"
            >
              <Phone className="w-5 h-5 text-primary-foreground" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
