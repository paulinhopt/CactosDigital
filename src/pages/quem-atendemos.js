import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ArrowRight, Building, Users, Target, TrendingUp, CheckCircle, Star, Award } from 'lucide-react'
import Link from 'next/link'

export default function QuemAtendemos() {
  const tiposEmpresas = [
    {
      tipo: 'PMEs',
      descricao: 'Pequenas e Médias Empresas',
      tamanho: '20-200 funcionários',
      icone: Building,
      cor: 'primary',
      caracteristicas: [
        'Crescimento acelerado',
        'Necessidade de escalabilidade',
        'Recursos limitados',
        'Foco em eficiência'
      ],
      desafios: [
        'Processos manuais',
        'Sistemas desconectados',
        'Falta de visibilidade',
        'Crescimento desorganizado'
      ],
      beneficios: [
        'Automação de processos',
        'Integração de sistemas',
        'Dashboards executivos',
        'Escalabilidade garantida'
      ]
    },
    {
      tipo: 'Startups',
      descricao: 'Empresas em Escala',
      tamanho: '5-50 funcionários',
      icone: TrendingUp,
      cor: 'secondary',
      caracteristicas: [
        'Alto potencial de crescimento',
        'Cultura ágil',
        'Recursos limitados',
        'Foco em inovação'
      ],
      desafios: [
        'Sistemas básicos',
        'Processos não definidos',
        'Crescimento rápido',
        'Necessidade de estrutura'
      ],
      beneficios: [
        'Arquitetura escalável',
        'Processos ágeis',
        'Sistemas integrados',
        'Base sólida para crescimento'
      ]
    },
    {
      tipo: 'Empresas Familiares',
      descricao: 'Negócios Tradicionais',
      tamanho: '10-100 funcionários',
      icone: Users,
      cor: 'accent',
      caracteristicas: [
        'Cultura tradicional',
        'Processos estabelecidos',
        'Resistência à mudança',
        'Foco em relacionamentos'
      ],
      desafios: [
        'Processos manuais',
        'Sistemas legados',
        'Resistência cultural',
        'Falta de padronização'
      ],
      beneficios: [
        'Modernização gradual',
        'Capacitação da equipe',
        'Processos padronizados',
        'Mudança cultural suave'
      ]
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

  return (
    <Layout 
      title="Quem Atendemos - Cactos Digital Consultoria em Transformação Digital"
      description="Conheça os tipos de empresas que atendemos e como nossa abordagem se adapta a cada perfil de negócio."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Quem Atendemos
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Atendemos empresas de diferentes portes e perfis, sempre adaptando 
              nossa abordagem às necessidades específicas de cada negócio.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">
                <Star className="w-3 h-3 mr-1" />
                PMEs
              </Badge>
              <Badge variant="outline">
                <TrendingUp className="w-3 h-3 mr-1" />
                Startups
              </Badge>
              <Badge variant="outline">
                <Users className="w-3 h-3 mr-1" />
                Empresas Familiares
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de Empresas */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Perfis de Empresas que Atendemos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Cada tipo de empresa tem necessidades específicas. Nossa abordagem se adapta a cada perfil.
            </p>
          </div>

          <div className="space-y-8">
            {tiposEmpresas.map((empresa, index) => {
              const IconComponent = empresa.icone
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${getColorClasses(empresa.cor)}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{empresa.tipo}</CardTitle>
                        <CardDescription className="text-lg">{empresa.descricao}</CardDescription>
                        <Badge variant="outline" className="mt-2">
                          {empresa.tamanho}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="caracteristicas">
                        <AccordionTrigger>Características Principais</AccordionTrigger>
                        <AccordionContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {empresa.caracteristicas.map((caracteristica, idx) => (
                              <div key={idx} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{caracteristica}</span>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="desafios">
                        <AccordionTrigger>Principais Desafios</AccordionTrigger>
                        <AccordionContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {empresa.desafios.map((desafio, idx) => (
                              <div key={idx} className="flex items-start">
                                <Target className="h-5 w-5 text-destructive mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{desafio}</span>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="beneficios">
                        <AccordionTrigger>Benefícios que Oferecemos</AccordionTrigger>
                        <AccordionContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {empresa.beneficios.map((beneficio, idx) => (
                              <div key={idx} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{beneficio}</span>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Casos de Sucesso */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Resultados Comprovados
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Nossa abordagem já transformou dezenas de empresas de diferentes perfis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">50+ Projetos</h3>
              <p className="text-muted-foreground">
                Empresas transformadas com sucesso
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">300% ROI Médio</h3>
              <p className="text-muted-foreground">
                Retorno sobre investimento comprovado
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">95% Satisfação</h3>
              <p className="text-muted-foreground">
                Clientes satisfeitos com os resultados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sua Empresa se Encaixa no Nosso Perfil?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Agende uma conversa e descubra como podemos ajudar sua empresa a crescer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/agende">
                Agendar Consultoria Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-transparent border-white text-white hover:bg-background hover:text-primary">
              <Link href="/casos-de-uso">Ver Casos de Sucesso</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}