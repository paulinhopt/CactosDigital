import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ArrowRight, Target, Wrench, TrendingUp, Headphones, CheckCircle, Star, Clock, Users } from 'lucide-react'
import Link from 'next/link'

export default function Servicos() {
  const servicos = [
    {
      id: 'planejamento',
      categoria: 'Planejamento Estratégico',
      icon: Target,
      color: 'blue',
      descricao: 'Definimos a direção tecnológica alinhada com seus objetivos de negócio',
      beneficios: [
        'Estratégia clara e mensurável',
        'Roadmap de implementação',
        'Análise de viabilidade técnica',
        'Definição de prioridades',
        'Mapeamento de riscos e oportunidades'
      ],
      indicado: 'Empresas que precisam de direcionamento estratégico em tecnologia',
      resultados: 'Visão clara do futuro tecnológico e plano de ação estruturado'
    },
    {
      id: 'implementacao',
      categoria: 'Implementação',
      icon: Wrench,
      color: 'green',
      descricao: 'Executamos projetos tecnológicos com metodologia ágil e eficiente',
      beneficios: [
        'Metodologia ágil testada',
        'Equipe especializada',
        'Gestão de projeto dedicada',
        'Comunicação transparente',
        'Entrega incremental de valor'
      ],
      indicado: 'Empresas com estratégia definida que precisam executar',
      resultados: 'Soluções implementadas com qualidade e dentro do prazo'
    },
    {
      id: 'otimizacao',
      categoria: 'Otimização',
      icon: TrendingUp,
      color: 'purple',
      descricao: 'Melhoramos sistemas existentes para maior eficiência e performance',
      beneficios: [
        'Auditoria completa de sistemas',
        'Identificação de gargalos',
        'Melhorias de performance',
        'Redução de custos operacionais',
        'Aumento da produtividade'
      ],
      indicado: 'Empresas com sistemas em funcionamento que precisam otimizar',
      resultados: 'Sistemas mais eficientes, rápidos e econômicos'
    },
    {
      id: 'suporte',
      categoria: 'Suporte Estratégico',
      icon: Headphones,
      color: 'orange',
      descricao: 'Acompanhamento contínuo e suporte especializado para evolução',
      beneficios: [
        'Suporte técnico especializado',
        'Evolução contínua dos sistemas',
        'Treinamento da equipe',
        'Monitoramento proativo',
        'Consultoria estratégica contínua'
      ],
      indicado: 'Empresas que precisam de suporte contínuo e evolução',
      resultados: 'Crescimento sustentável e evolução contínua da tecnologia'
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-primary/10 text-primary',
      green: 'bg-primary/10 text-primary',
      purple: 'bg-secondary/10 text-secondary-foreground',
      orange: 'bg-accent/10 text-accent-foreground'
    }
    return colors[color] || colors.blue
  }

  return (
    <Layout 
      title="Serviços - Cactos Digital Consultoria em Transformação Digital"
      description="Conheça nossos serviços de planejamento estratégico, implementação, otimização e suporte em transformação digital."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nossos Serviços
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Oferecemos uma abordagem completa para transformação digital, 
              desde o planejamento estratégico até o suporte contínuo.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">
                <Star className="w-3 h-3 mr-1" />
                Serviços Principais
              </Badge>
              <Badge variant="outline">
                <Clock className="w-3 h-3 mr-1" />
                Metodologia Ágil
              </Badge>
              <Badge variant="outline">
                <Users className="w-3 h-3 mr-1" />
                Foco em Pessoas
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Principais */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="principais" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="principais">Serviços Principais</TabsTrigger>
              <TabsTrigger value="complementares">Serviços Complementares</TabsTrigger>
            </TabsList>
            
            <TabsContent value="principais" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {servicos.map((servico) => {
                  const IconComponent = servico.icon
                  return (
                    <Card key={servico.id} className="h-full hover:shadow-lg transition-shadow duration-300">
                      <CardHeader>
                        <div className="flex items-center mb-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${getColorClasses(servico.color)}`}>
                            <IconComponent className="h-6 w-6" />
                          </div>
                          <CardTitle className="text-2xl">{servico.categoria}</CardTitle>
                        </div>
                        <CardDescription className="text-lg">
                          {servico.descricao}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="beneficios">
                            <AccordionTrigger>Benefícios Tangíveis</AccordionTrigger>
                            <AccordionContent>
                              <ul className="space-y-2">
                                {servico.beneficios.map((beneficio, index) => (
                                  <li key={index} className="flex items-start">
                                    <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-muted-foreground">{beneficio}</span>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                          
                          <AccordionItem value="indicacao">
                            <AccordionTrigger>Para quem é indicado</AccordionTrigger>
                            <AccordionContent>
                              <p className="text-muted-foreground text-sm mb-3">{servico.indicado}</p>
                              <p className="text-sm font-medium text-foreground">Resultados esperados:</p>
                              <p className="text-muted-foreground text-sm">{servico.resultados}</p>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="complementares" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>Consultoria em Cultura Digital</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Desenvolvimento de cultura digital e mudança organizacional
                    </p>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="detalhes">
                        <AccordionTrigger>Detalhes do Serviço</AccordionTrigger>
                        <AccordionContent>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Workshops de transformação</li>
                            <li>• Treinamento de liderança</li>
                            <li>• Mudança de mindset</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Wrench className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>Integração de Sistemas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Conectamos sistemas existentes para maior eficiência
                    </p>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="detalhes">
                        <AccordionTrigger>Detalhes do Serviço</AccordionTrigger>
                        <AccordionContent>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• APIs e integrações</li>
                            <li>• Migração de dados</li>
                            <li>• Automação de processos</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                      <TrendingUp className="h-8 w-8 text-secondary-foreground" />
                    </div>
                    <CardTitle>Análise de Dados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Transformamos dados em insights estratégicos
                    </p>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="detalhes">
                        <AccordionTrigger>Detalhes do Serviço</AccordionTrigger>
                        <AccordionContent>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Dashboards executivos</li>
                            <li>• Relatórios automatizados</li>
                            <li>• Business Intelligence</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Processo de Trabalho */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Como Trabalhamos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Metodologia estruturada para garantir resultados consistentes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Descoberta</h3>
              <p className="text-muted-foreground">
                Entendemos profundamente seu negócio, desafios e objetivos
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Estratégia</h3>
              <p className="text-muted-foreground">
                Desenvolvemos um plano personalizado e alinhado com suas metas
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Execução</h3>
              <p className="text-muted-foreground">
                Implementamos com metodologia ágil e acompanhamento próximo
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Evolução</h3>
              <p className="text-muted-foreground">
                Acompanhamos resultados e evoluímos continuamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para Transformar seu Negócio?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Agende uma conversa e descubra qual serviço é ideal para sua empresa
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