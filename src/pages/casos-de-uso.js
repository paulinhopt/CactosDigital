import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ArrowRight, Building, Users, ShoppingCart, TrendingUp, CheckCircle, Star, Award, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function CasosDeUso() {
  const casos = [
    {
      id: 'varejo-ecommerce',
      categoria: 'Varejo',
      titulo: 'E-commerce Integrado',
      empresa: 'Loja de Moda Feminina',
      tamanho: '50 funcionários',
      icone: ShoppingCart,
      cor: 'primary',
      desafio: 'Sistema de vendas online desconectado do estoque físico, causando problemas de disponibilidade e atendimento ao cliente.',
      solucao: 'Implementamos uma plataforma integrada que conecta vendas online, estoque físico e atendimento ao cliente.',
      tecnologias: ['Shopify', 'ERP Integrado', 'CRM', 'WhatsApp Business'],
      resultados: [
        'Aumento de 150% nas vendas online',
        'Redução de 80% nos problemas de estoque',
        'Melhoria de 90% no atendimento ao cliente',
        'ROI de 400% em 6 meses'
      ],
      duracao: '3 meses',
      investimento: 'R$ 25.000'
    },
    {
      id: 'industria-automacao',
      categoria: 'Indústria',
      titulo: 'Automação de Produção',
      empresa: 'Indústria de Componentes',
      tamanho: '120 funcionários',
      icone: Building,
      cor: 'secondary',
      desafio: 'Processos de produção manuais e falta de visibilidade sobre eficiência e qualidade dos produtos.',
      solucao: 'Sistema de automação com IoT para monitoramento em tempo real da produção e controle de qualidade.',
      tecnologias: ['IoT Sensors', 'Dashboard Analytics', 'Machine Learning', 'Mobile App'],
      resultados: [
        'Aumento de 40% na produtividade',
        'Redução de 60% nos defeitos',
        'Economia de R$ 50.000/mês em custos',
        'ROI de 300% em 8 meses'
      ],
      duracao: '4 meses',
      investimento: 'R$ 80.000'
    },
    {
      id: 'servicos-crm',
      categoria: 'Serviços',
      titulo: 'CRM Personalizado',
      empresa: 'Agência de Marketing',
      tamanho: '25 funcionários',
      icone: Users,
      cor: 'accent',
      desafio: 'Gestão de clientes e projetos feita em planilhas, causando perda de informações e falta de controle.',
      solucao: 'CRM customizado integrado com ferramentas de marketing e gestão de projetos.',
      tecnologias: ['CRM Customizado', 'Marketing Automation', 'Analytics', 'Integração APIs'],
      resultados: [
        'Aumento de 200% na retenção de clientes',
        'Redução de 70% no tempo de gestão',
        'Melhoria de 85% na satisfação do cliente',
        'ROI de 500% em 4 meses'
      ],
      duracao: '2 meses',
      investimento: 'R$ 15.000'
    },
    {
      id: 'saude-telemedicina',
      categoria: 'Saúde',
      titulo: 'Plataforma de Telemedicina',
      empresa: 'Clínica Médica',
      tamanho: '80 funcionários',
      icone: Users,
      cor: 'primary',
      desafio: 'Necessidade de atendimento remoto durante a pandemia e gestão complexa de prontuários.',
      solucao: 'Plataforma completa de telemedicina com prontuário eletrônico integrado.',
      tecnologias: ['Telemedicina', 'Prontuário Eletrônico', 'Agendamento Online', 'Mobile App'],
      resultados: [
        'Aumento de 300% no atendimento',
        'Redução de 50% nos custos operacionais',
        'Melhoria de 95% na satisfação dos pacientes',
        'ROI de 250% em 6 meses'
      ],
      duracao: '3 meses',
      investimento: 'R$ 40.000'
    }
  ]

  const getColorClasses = (cor) => {
    const cores = {
      primary: 'bg-primary/10 text-primary',
      secondary: 'bg-secondary/10 text-secondary-foreground',
      accent: 'bg-accent/10 text-accent-foreground'
    }
    return cores[cor] || cores.primary
  }

  const categorias = [...new Set(casos.map(caso => caso.categoria))]

  return (
    <Layout 
      title="Casos de Uso - Cactos Digital Consultoria em Transformação Digital"
      description="Conheça casos reais de transformação digital que realizamos para empresas de diferentes setores e portes."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Casos de Uso Reais
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Projetos reais que transformaram negócios e geraram resultados 
              mensuráveis para nossos clientes.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">
                <Award className="w-3 h-3 mr-1" />
                Casos Reais
              </Badge>
              <Badge variant="outline">
                <TrendingUp className="w-3 h-3 mr-1" />
                ROI Comprovado
              </Badge>
              <Badge variant="outline">
                <Star className="w-3 h-3 mr-1" />
                Resultados Mensuráveis
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Casos por Categoria */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue={categorias[0]} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              {categorias.map((categoria) => (
                <TabsTrigger key={categoria} value={categoria}>
                  {categoria}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {categorias.map((categoria) => (
              <TabsContent key={categoria} value={categoria} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {casos
                    .filter(caso => caso.categoria === categoria)
                    .map((caso) => {
                      const IconComponent = caso.icone
                      return (
                        <Card key={caso.id} className="hover:shadow-lg transition-shadow duration-300">
                          <CardHeader>
                            <div className="flex items-center mb-4">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${getColorClasses(caso.cor)}`}>
                                <IconComponent className="h-6 w-6" />
                              </div>
                              <div>
                                <CardTitle className="text-xl">{caso.titulo}</CardTitle>
                                <CardDescription>{caso.empresa}</CardDescription>
                                <div className="flex gap-2 mt-2">
                                  <Badge variant="outline">{caso.tamanho}</Badge>
                                  <Badge variant="secondary">{caso.duracao}</Badge>
                                </div>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold text-foreground mb-2">Desafio:</h4>
                                <p className="text-sm text-muted-foreground">{caso.desafio}</p>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold text-foreground mb-2">Tecnologias:</h4>
                                <div className="flex flex-wrap gap-1">
                                  {caso.tecnologias.map((tech, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {tech}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="flex justify-between items-center pt-4 border-t">
                                <div>
                                  <p className="text-sm text-muted-foreground">Investimento</p>
                                  <p className="font-semibold text-foreground">{caso.investimento}</p>
                                </div>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button variant="outline" size="sm">
                                      Ver Detalhes
                                      <ExternalLink className="ml-2 h-4 w-4" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                      <DialogTitle className="flex items-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${getColorClasses(caso.cor)}`}>
                                          <IconComponent className="h-4 w-4" />
                                        </div>
                                        {caso.titulo}
                                      </DialogTitle>
                                      <DialogDescription>
                                        {caso.empresa} • {caso.tamanho} • {caso.duracao}
                                      </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-6">
                                      <div>
                                        <h4 className="font-semibold text-foreground mb-2">Desafio Inicial:</h4>
                                        <p className="text-muted-foreground">{caso.desafio}</p>
                                      </div>
                                      
                                      <div>
                                        <h4 className="font-semibold text-foreground mb-2">Solução Implementada:</h4>
                                        <p className="text-muted-foreground">{caso.solucao}</p>
                                      </div>
                                      
                                      <div>
                                        <h4 className="font-semibold text-foreground mb-2">Tecnologias Utilizadas:</h4>
                                        <div className="flex flex-wrap gap-2">
                                          {caso.tecnologias.map((tech, index) => (
                                            <Badge key={index} variant="secondary">
                                              {tech}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <h4 className="font-semibold text-foreground mb-2">Resultados Alcançados:</h4>
                                        <ul className="space-y-2">
                                          {caso.resultados.map((resultado, index) => (
                                            <li key={index} className="flex items-start">
                                              <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                                              <span className="text-muted-foreground">{resultado}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                      
                                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                        <div>
                                          <p className="text-sm text-muted-foreground">Investimento</p>
                                          <p className="font-semibold text-foreground">{caso.investimento}</p>
                                        </div>
                                        <div>
                                          <p className="text-sm text-muted-foreground">Duração</p>
                                          <p className="font-semibold text-foreground">{caso.duracao}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Estatísticas */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Resultados Comprovados
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Números que comprovam a eficácia da nossa abordagem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">50+</h3>
              <p className="text-muted-foreground">Projetos Realizados</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">300%</h3>
              <p className="text-muted-foreground">ROI Médio</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">95%</h3>
              <p className="text-muted-foreground">Satisfação dos Clientes</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">15+</h3>
              <p className="text-muted-foreground">Anos de Experiência</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quer ser o Próximo Caso de Sucesso?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Agende uma conversa e descubra como podemos transformar seu negócio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/agende">
                Agendar Consultoria Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-transparent border-white text-white hover:bg-background hover:text-primary">
              <Link href="/contato">Falar com Especialista</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}