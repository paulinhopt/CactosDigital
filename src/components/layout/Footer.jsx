import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Cactos Digital</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Consultoria especializada em transformação digital responsável. 
              Ajudamos empresas a crescer através da tecnologia, sempre com foco 
              no negócio e na sustentabilidade.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-primary-foreground/80">
                <Mail className="h-4 w-4 mr-2" />
                <span>contato@cactosdigital.com</span>
              </div>
              <div className="flex items-center text-primary-foreground/80">
                <Phone className="h-4 w-4 mr-2" />
                <span>+55 (11) 99999-9999</span>
              </div>
              <div className="flex items-center text-primary-foreground/80">
                <MapPin className="h-4 w-4 mr-2" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/metodologia" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Metodologia
                </Link>
              </li>
              <li>
                <Link href="/casos-de-uso" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Casos de Uso
                </Link>
              </li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/servicos#planejamento" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Planejamento Estratégico
                </Link>
              </li>
              <li>
                <Link href="/servicos#implementacao" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Implementação
                </Link>
              </li>
              <li>
                <Link href="/servicos#otimizacao" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Otimização
                </Link>
              </li>
              <li>
                <Link href="/servicos#suporte" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Suporte Estratégico
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-foreground/60 text-sm">
              © {currentYear} Cactos Digital. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacidade" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
