import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ArrowRight, Search, Lightbulb, Wrench, TrendingUp, CheckCircle, Users, Target, BarChart3, Clock, Award } from 'lucide-react'
import Link from 'next/link'

export default function Metodologia() {
  const etapas = [
    {
      numero: 1,
      titulo: 'Diagnóstico',
      icone: Search,
      cor: 'blue',
      descricao: 'Análise profunda do cenário atual e identificação de oportunidades',
      atividades: [
        'Entrevistas com stakeholders',
        'Análise de processos existentes',
        'Avaliação de sistemas atuais',
        'Identificação de gargalos',
        'Mapeamento de necessidades'
      ],
      duracao: '2-3 semanas',
      entregaveis: 'Relatório de diagnóstico e roadmap inicial'
    },
    {
      numero: 2,
      titulo: 'Desenho',
      icone: Lightbulb,
      cor: 'green',
      descricao: 'Criação da estratégia e arquitetura da solução',
      atividades: [
        'Definição da arquitetura técnica',
        'Especificação de requisitos',
        'Planejamento de recursos',
        'Cronograma detalhado',
        'Definição de métricas de sucesso'
      ],
      duracao: '1-2 semanas',
      entregaveis: 'Especificação técnica e plano de projeto'
    },
    {
      numero: 3,
      titulo: 'Implementação',
      icone: Wrench,
      cor: 'purple',
      descricao: 'Execução do projeto com metodologia ágil',
      atividades: [
        'Desenvolvimento iterativo',
        'Testes contínuos',
        'Integração com sistemas existentes',
        'Treinamento da equipe',
        'Documentação técnica'
      ],
      duracao: '4-12 semanas',
      entregaveis: 'Solução implementada e equipe capacitada'
    },
    {
      numero: 4,
      titulo: 'Evolução',
      icone: TrendingUp,
      cor: 'orange',
      descricao: 'Monitoramento e melhoria contínua',
      atividades: [
        'Monitoramento de performance',
        'Análise de métricas',
        'Otimizações baseadas em dados',
        'Suporte técnico',
        'Evolução da solução'
      ],
      duracao: 'Contínuo',
      entregaveis: 'Relatórios de performance e melhorias'
    }
  ]

  const getColorClasses = (cor) => {
    const cores = {
      blue: 'bg-primary/10 text-primary',
      green: 'bg-primary/10 text-primary',
      purple: 'bg-secondary/10 text-secondary-foreground',
      orange: 'bg-accent/10 text-accent-foreground'
    }
    return cores[cor] || cores.blue
  }

  return (
    <Layout 
      title="Metodologia - Cactos Digital Consultoria em Transformação Digital"
      description="Conheça nossa metodologia estruturada para transformação digital, desde o diagnóstico até a evolução contínua."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nossa Metodologia
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Processo estruturado e testado para garantir resultados consistentes 
              em projetos de transformação digital.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">
                <Award className="w-3 h-3 mr-1" />
                Metodologia Testada
              </Badge>
              <Badge variant="outline">
                <Clock className="w-3 h-3 mr-1" />
                Processo Ágil
              </Badge>
              <Badge variant="outline">
                <Target className="w-3 h-3 mr-1" />
                Resultados Garantidos
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia Principal */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="etapas" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="etapas">Etapas da Metodologia</TabsTrigger>
              <TabsTrigger value="detalhes">Detalhes Técnicos</TabsTrigger>
            </TabsList>
            
            <TabsContent value="etapas" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {etapas.map((etapa) => {
                  const IconComponent = etapa.icone
                  return (
                    <Card key={etapa.numero} className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="text-center">
                        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${getColorClasses(etapa.cor)}`}>
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <div className="flex items-center justify-center mb-2">
                          <Badge variant="outline" className="mr-2">
                            Etapa {etapa.numero}
                          </Badge>
                          <Badge variant="secondary">
                            <Clock className="w-3 h-3 mr-1" />
                            {etapa.duracao}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{etapa.titulo}</CardTitle>
                        <CardDescription className="text-sm">
                          {etapa.descricao}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="atividades">
                            <AccordionTrigger className="text-sm">Atividades Principais</AccordionTrigger>
                            <AccordionContent>
                              <ul className="space-y-1 text-sm">
                                {etapa.atividades.map((atividade, index) => (
                                  <li key={index} className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                                    <span className="text-muted-foreground">{atividade}</span>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                          
                          <AccordionItem value="entregaveis">
                            <AccordionTrigger className="text-sm">Entregáveis</AccordionTrigger>
                            <AccordionContent>
                              <p className="text-sm text-muted-foreground">{etapa.entregaveis}</p>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="detalhes" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="h-5 w-5 mr-2 text-primary" />
                      Abordagem Colaborativa
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Trabalhamos lado a lado com sua equipe, garantindo que o conhecimento 
                      seja transferido e a solução seja sustentável.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Workshops</Badge>
                      <Badge variant="outline">Treinamentos</Badge>
                      <Badge variant="outline">Mentoria</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                      Métricas e KPIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Definimos métricas claras desde o início para medir o sucesso 
                      e o retorno sobre investimento.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">ROI</Badge>
                      <Badge variant="outline">Performance</Badge>
                      <Badge variant="outline">Satisfação</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="h-5 w-5 mr-2 text-primary" />
                      Foco em Resultados
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Cada etapa é projetada para entregar valor tangível e 
                      aproximar o cliente dos objetivos de negócio.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Valor Incremental</Badge>
                      <Badge variant="outline">Objetivos Claros</Badge>
                      <Badge variant="outline">Resultados Mensuráveis</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                      Evolução Contínua
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Acompanhamos a evolução da solução e fazemos ajustes baseados 
                      em dados e feedback contínuo.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Monitoramento</Badge>
                      <Badge variant="outline">Otimização</Badge>
                      <Badge variant="outline">Melhoria Contínua</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Diferenciais da Metodologia */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Por que Nossa Metodologia Funciona
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Combinação única de experiência técnica e abordagem humana
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Testada em 50+ Projetos</h3>
              <p className="text-muted-foreground">
                Metodologia refinada através de anos de experiência prática
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Centrada nas Pessoas</h3>
              <p className="text-muted-foreground">
                Prioriza o desenvolvimento humano e a mudança cultural
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Resultados Comprovados</h3>
              <p className="text-muted-foreground">
                ROI médio de 300% em projetos de transformação digital
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para Aplicar Nossa Metodologia?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Agende uma conversa e descubra como podemos ajudar sua empresa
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