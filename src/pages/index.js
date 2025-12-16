import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ArrowRight, CheckCircle, Target, Users, Zap, Star, Award, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Transformação Digital
              <span className="text-primary block">Responsável</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Ajudamos empresas a crescer através da tecnologia, sempre com foco no negócio, 
              na sustentabilidade e no desenvolvimento da sua equipe.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                <Star className="w-3 h-3 mr-1" />
                Consultoria Gratuita
              </Badge>
              <Badge variant="outline" className="text-sm px-3 py-1">
                <Award className="w-3 h-3 mr-1" />
                15+ Anos de Experiência
              </Badge>
              <Badge variant="outline" className="text-sm px-3 py-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                Resultados Comprovados
              </Badge>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/agende">
                  Agende uma Consultoria Gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/sobre">Conheça Nossa Abordagem</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Problema que Resolvemos */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              O Problema que Resolvemos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Muitas empresas investem em tecnologia sem uma estratégia clara, 
              resultando em desperdício de recursos e frustração.
            </p>
          </div>
          
          <TooltipProvider>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4 cursor-help">
                        <Target className="h-6 w-6 text-destructive" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Problema comum em 70% das empresas</p>
                    </TooltipContent>
                  </Tooltip>
                  <CardTitle className="text-xl">Falta de Direcionamento</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Investimentos em tecnologia sem alinhamento com objetivos de negócio
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="mx-auto w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4 cursor-help">
                        <Users className="h-6 w-6 text-accent-foreground" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Principal causa de falha em projetos</p>
                    </TooltipContent>
                  </Tooltip>
                  <CardTitle className="text-xl">Resistência da Equipe</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Mudanças tecnológicas implementadas sem preparar e envolver as pessoas
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="mx-auto w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mb-4 cursor-help">
                        <Zap className="h-6 w-6 text-secondary-foreground" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>ROI médio abaixo de 30%</p>
                    </TooltipContent>
                  </Tooltip>
                  <CardTitle className="text-xl">ROI Desapontador</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Expectativas não atendidas e retorno sobre investimento abaixo do esperado
                  </p>
                </CardContent>
              </Card>
            </div>
          </TooltipProvider>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Por que nos Procuram */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Por que Empresas nos Procuram
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Nossa abordagem combina estratégia, tecnologia e pessoas para resultados sustentáveis
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">Abordagem Holística</Badge>
              <Badge variant="outline">Foco em Pessoas</Badge>
              <Badge variant="outline">Resultados Mensuráveis</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Estratégia Clara</h3>
              <p className="text-muted-foreground">
                Planejamento alinhado com objetivos de negócio e capacidades da equipe
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Foco nas Pessoas</h3>
              <p className="text-muted-foreground">
                Capacitação e envolvimento da equipe em todo o processo de transformação
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Resultados Mensuráveis</h3>
              <p className="text-muted-foreground">
                Métricas claras e acompanhamento contínuo do progresso e ROI
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Implementação Ágil</h3>
              <p className="text-muted-foreground">
                Metodologia testada para execução eficiente e entrega de valor rápido
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Nosso Diferencial */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Nosso Diferencial
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Não somos apenas consultores de tecnologia. Somos parceiros estratégicos 
                que entendem que a transformação digital é, antes de tudo, uma transformação cultural.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground">Tecnologia como Meio, não Fim</h3>
                    <p className="text-muted-foreground">Focamos no problema de negócio, não na tecnologia em si</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground">Trabalhamos ao Lado da Equipe</h3>
                    <p className="text-muted-foreground">Capacitamos e empoderamos, não substituímos</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground">Abordagem Sustentável</h3>
                    <p className="text-muted-foreground">Soluções que crescem com o negócio e duram no longo prazo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Pronto para Transformar seu Negócio?
              </h3>
              <p className="text-muted-foreground mb-6">
                Agende uma conversa gratuita e descubra como podemos ajudar sua empresa 
                a crescer de forma sustentável através da tecnologia.
              </p>
              <Button size="lg" asChild>
                <Link href="/agende">
                  Agendar Consultoria Gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* CTA Final */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vamos Conversar sobre seu Projeto?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Descubra como podemos ajudar sua empresa a crescer através da tecnologia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contato">Entrar em Contato</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/casos-de-uso">Ver Casos de Sucesso</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
